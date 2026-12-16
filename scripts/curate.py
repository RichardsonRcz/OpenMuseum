#!/usr/bin/env python3
# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "pillow>=10",
#   "truststore>=0.9",
# ]
# ///
"""Unified local curation CLI for OpenMuseum.

Fetch verified open-access (CC0-1.0 / CC-BY-4.0 / CC-BY-SA-3.0 / CC-BY-SA-4.0 / MUSEUM-TERMS / PUBLIC-DOMAIN)
artworks from world museums, resize & convert non-MUSEUM-TERMS images
to WebP, preserve original bytes for MUSEUM-TERMS, check duplicates, and
scaffold/update museums/<museum>/<exhibition>/exhibition.json.
"""

from __future__ import annotations

import argparse
import csv
import hashlib
import html
import io
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass
from pathlib import Path
from typing import Any

try:
    import truststore  # type: ignore

    truststore.inject_into_ssl()
except ImportError:
    pass

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
MUSEUMS_DIR = ROOT / "museums"
ART_DIR = ROOT / "public" / "art"
THUMBS_DIR = ROOT / "public" / "thumbs"
UA = "OpenMuseum-Curator/0.2 (+https://github.com/RichardsonRcz/OpenMuseum)"
SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
THEMES = ("jade", "nile", "salon")
TRACKING_PARAMS = {"fbclid", "gclid", "searchfield", "ft", "offset", "pos", "rpp"}
ALLOWED_LICENSES = {
    "CC0-1.0",
    "CC-BY-4.0",
    "CC-BY-SA-3.0",
    "CC-BY-SA-4.0",
    "MUSEUM-TERMS",
    "PUBLIC-DOMAIN",
}
RIGHTS_REQUIRED_LICENSES = {
    "MUSEUM-TERMS",
    "PUBLIC-DOMAIN",
    "CC-BY-SA-3.0",
    "CC-BY-SA-4.0",
}
ORIGINAL_EXTS = {"webp", "jpg", "jpeg", "png"}
MAX_ORIGINAL_BYTES = 20 * 1024 * 1024
SI_API_KEY: str | None = None


def smithsonian_api_key() -> str:
    return (
        SI_API_KEY
        or os.environ.get("SMITHSONIAN_API_KEY")
        or os.environ.get("DATA_GOV_API_KEY")
        or "DEMO_KEY"
    ).strip()


@dataclass
class Candidate:
    provider: str
    ref_id: str
    title_en: str
    title_zh: str
    creator: str
    date: str
    source: str
    license: str  # "CC0-1.0" | "CC-BY-4.0" | "CC-BY-SA-3.0" | "CC-BY-SA-4.0" | "MUSEUM-TERMS" | "PUBLIC-DOMAIN"
    attribution: str | None
    image_url: str = ""
    image_slug: str = "item"
    local_file: str | None = None
    rights: str | None = None
    text_en: str = ""
    text_zh: str = ""


def is_valid_https(url: str) -> bool:
    try:
        u = urllib.parse.urlsplit(url.strip())
        return u.scheme.lower() == "https" and bool(u.netloc)
    except Exception:
        return False


def http_get_bytes(url: str, timeout: int = 25, method: str = "GET", retries: int = 2) -> bytes:
    req = urllib.request.Request(
        url,
        method=method,
        headers={
            "User-Agent": UA,
            "Accept": "application/ld+json, application/json, image/*, */*",
        },
    )
    for attempt in range(retries + 1):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read()
        except urllib.error.HTTPError as exc:
            if exc.code == 429 and attempt < retries:
                time.sleep(2.0 * (attempt + 1))
                continue
            raise
        except (urllib.error.URLError, TimeoutError, OSError):
            if attempt >= retries:
                raise
            time.sleep(1.0 * (attempt + 1))
    raise RuntimeError("unreachable")


def http_get_json(url: str, timeout: int = 20) -> Any:
    return json.loads(http_get_bytes(url, timeout=timeout).decode("utf-8"))


def url_ok(url: str) -> bool:
    try:
        http_get_bytes(url, timeout=10, method="HEAD")
        return True
    except Exception:
        return False


def to_slug(text: str, fallback: str = "item") -> str:
    s = re.sub(r"[^a-zA-Z0-9]+", "-", text.lower()).strip("-")
    return s[:64] if s else fallback


def normalize_source(raw: str) -> str:
    """Mirror normalizeSource() from src/catalog.ts for pre-upload dedupe."""
    trimmed = raw.strip()
    if not trimmed:
        return ""
    try:
        u = urllib.parse.urlsplit(trimmed)
    except Exception:
        return trimmed.lower()
    host = (u.hostname or "").lower().removeprefix("www.")
    path = re.sub(r"/+$", "", u.path) or "/"
    if host == "metmuseum.org":
        m = re.match(r"^/art/collection/search/(\d+)$", path, re.I)
        if m:
            return f"met:{m.group(1)}"
    if host == "clevelandart.org":
        m = re.match(r"^/art/([^/]+)$", path, re.I)
        if m:
            return f"cma:{m.group(1).lower()}"
    if host == "nga.gov":
        m = re.match(
            r"^/(?:collection/art-object-page\.(\d+)\.html|artworks/(\d+))$",
            path,
            re.I,
        )
        if m:
            return f"nga:{m.group(1) or m.group(2)}"
    if host == "getty.edu":
        m = re.match(r"^/art/collection/object/([^/]+)$", path, re.I)
        if m:
            return f"getty:{m.group(1).lower()}"
    if host == "rijksmuseum.nl":
        m = re.match(r"^/(?:en|nl)/collecti(?:e|on)/(?:object/)?([^/?#]+)$", path, re.I)
        if m:
            return f"rijks:{m.group(1).split('--')[0].lower()}"
    kept = sorted(
        (k, v)
        for k, v in urllib.parse.parse_qsl(u.query, keep_blank_values=True)
        if not k.lower().startswith("utm_") and k.lower() not in TRACKING_PARAMS
    )
    qs = ("?" + urllib.parse.urlencode(kept)) if kept else ""
    return f"{u.scheme.lower()}://{host}{path.lower()}{qs}"


def load_catalog_index() -> tuple[dict[str, dict[str, Any]], dict[str, str]]:
    """Return (normalized_source -> info, sha256 -> art filename)."""
    sources: dict[str, dict[str, Any]] = {}
    hashes: dict[str, str] = {}
    for exh_path in sorted(MUSEUMS_DIR.glob("*/*/exhibition.json")):
        rel_id = f"{exh_path.parent.parent.name}/{exh_path.parent.name}"
        data = json.loads(exh_path.read_text(encoding="utf-8"))
        for item in data.get("items", []):
            norm = normalize_source(item.get("source", ""))
            if norm and norm not in sources:
                sources[norm] = {"exhibition": rel_id, "item": item}
    if ART_DIR.exists():
        for img_path in sorted(ART_DIR.iterdir()):
            if (
                img_path.is_file()
                and img_path.suffix.lower().lstrip(".") in ORIGINAL_EXTS
            ):
                digest = hashlib.sha256(img_path.read_bytes()).hexdigest()
                hashes[digest] = img_path.name
    return sources, hashes


# ---------------------------------------------------------------------------
# Provider adapters
# ---------------------------------------------------------------------------


def met_resolve(ref_id: str) -> Candidate:
    d = http_get_json(
        f"https://collectionapi.metmuseum.org/public/collection/v1/objects/{urllib.parse.quote(ref_id)}"
    )
    if not d.get("isPublicDomain"):
        raise ValueError(f"met:{ref_id} is not marked isPublicDomain=true")
    img_url = d.get("primaryImage") or d.get("primaryImageSmall")
    if not img_url:
        raise ValueError(f"met:{ref_id} has no primaryImage")
    title = (d.get("title") or f"Met {ref_id}").strip()
    creator = (d.get("artistDisplayName") or d.get("culture") or "Unknown").strip()
    date = (d.get("objectDate") or "Date unknown").strip()
    source = d.get("objectURL") or f"https://www.metmuseum.org/art/collection/search/{ref_id}"
    return Candidate(
        provider="met",
        ref_id=str(d.get("objectID", ref_id)),
        title_en=title,
        title_zh=title,
        creator=creator,
        date=date,
        source=source,
        license="CC0-1.0",
        attribution=None,
        image_url=img_url,
        image_slug=f"met-{d.get('objectID', ref_id)}",
    )


def met_search(query: str, limit: int) -> list[Candidate]:
    d = http_get_json(
        "https://collectionapi.metmuseum.org/public/collection/v1.1/search?isPublicDomain=true&hasImages=true&q="
        + urllib.parse.quote(query)
    )
    out: list[Candidate] = []
    for oid in (d.get("objectIDs") or [])[: limit * 3]:
        if len(out) >= limit:
            break
        try:
            out.append(met_resolve(str(oid)))
        except Exception:
            continue
    return out


def cleveland_from_record(d: dict[str, Any]) -> Candidate:
    if d.get("share_license_status") != "CC0":
        raise ValueError(f"cleveland:{d.get('id')} license is {d.get('share_license_status')}, not CC0")
    imgs = d.get("images") or {}
    img_obj = imgs.get("print") or imgs.get("web") or {}
    img_url = img_obj.get("url")
    if not img_url:
        raise ValueError(f"cleveland:{d.get('id')} has no image URL")
    creators = [c.get("description", "").strip() for c in d.get("creators") or [] if c.get("description")]
    if creators:
        creator = re.sub(r"\s*\([^)]*\)$", "", creators[0]).strip() or creators[0]
    else:
        cultures = d.get("culture") or []
        creator = cultures[0] if cultures else "Unknown"
    acc = d.get("accession_number") or str(d.get("id"))
    return Candidate(
        provider="cleveland",
        ref_id=str(d.get("id")),
        title_en=(d.get("title") or f"Cleveland {acc}").strip(),
        title_zh=(d.get("title") or f"Cleveland {acc}").strip(),
        creator=creator,
        date=(d.get("creation_date") or "Date unknown").strip(),
        source=d.get("url") or f"https://clevelandart.org/art/{acc}",
        license="CC0-1.0",
        attribution=None,
        image_url=img_url,
        image_slug=f"cma-{to_slug(acc)}",
    )


def cleveland_resolve(ref_id: str) -> Candidate:
    d = http_get_json(
        f"https://openaccess-api.clevelandart.org/api/artworks/{urllib.parse.quote(ref_id)}"
    )
    return cleveland_from_record(d["data"])


def cleveland_search(query: str, limit: int) -> list[Candidate]:
    d = http_get_json(
        f"https://openaccess-api.clevelandart.org/api/artworks/?cc0=1&has_image=1&limit={limit}&q="
        + urllib.parse.quote(query)
    )
    out: list[Candidate] = []
    for rec in d.get("data") or []:
        try:
            out.append(cleveland_from_record(rec))
        except Exception:
            continue
    return out


def rijksmuseum_from_uri(uri: str) -> Candidate:
    obj = http_get_json(uri)
    obj_num = ""
    titles: list[str] = []
    for ident in obj.get("identified_by") or []:
        if ident.get("type") == "Identifier" and not obj_num:
            obj_num = (ident.get("content") or "").strip()
        elif ident.get("type") == "Name" and ident.get("content"):
            langs = [l.get("id", "") for l in ident.get("language") or []]
            # Prefer English label first when available
            if any("300388277" in x for x in langs):
                titles.insert(0, ident["content"].strip())
            else:
                titles.append(ident["content"].strip())

    img_url = ""
    web_url = ""
    pd_ok = False
    for subj in obj.get("subject_of") or []:
        for dc in subj.get("digitally_carried_by") or []:
            for ap in dc.get("access_point") or []:
                u = ap.get("id", "")
                if "iiif.micr.io" in u or "googleusercontent" in u:
                    img_url = u.replace("/full/max/", "/full/1800,/")
                    for ref in dc.get("referred_to_by") or []:
                        c = ref.get("content", "")
                        if "creativecommons.org/publicdomain/" in c:
                            pd_ok = True
                elif "rijksmuseum.nl" in u:
                    web_url = u
    if not img_url or not pd_ok:
        raise ValueError(f"rijksmuseum:{obj_num or uri} missing public-domain IIIF image")

    creator = "Unknown"
    prod = obj.get("produced_by") or {}
    parts = prod.get("part") or ([prod] if prod else [])
    for p in parts:
        for actor in p.get("carried_out_by") or []:
            notes = actor.get("notation") or []
            if notes:
                creator = notes[0].get("@value") or creator
                break
        if creator != "Unknown":
            break

    date = "Date unknown"
    ts = prod.get("timespan") or next((p.get("timespan") for p in parts if p.get("timespan")), None)
    if isinstance(ts, dict):
        for n in ts.get("identified_by") or []:
            if n.get("content"):
                date = n["content"].strip()
                break

    title = titles[0] if titles else (obj_num or uri.rsplit("/", 1)[-1])
    return Candidate(
        provider="rijksmuseum",
        ref_id=obj_num or uri.rsplit("/", 1)[-1],
        title_en=title,
        title_zh=title,
        creator=creator,
        date=date,
        source=web_url or uri,
        license="CC0-1.0",
        attribution=None,
        image_url=img_url,
        image_slug=f"rijks-{to_slug(obj_num or uri.rsplit('/', 1)[-1])}",
    )


def rijksmuseum_resolve(ref_id: str) -> Candidate:
    if ref_id.isdigit():
        return rijksmuseum_from_uri(f"https://id.rijksmuseum.nl/{ref_id}")
    d = http_get_json(
        "https://data.rijksmuseum.nl/search/collection?imageAvailable=true&objectNumber="
        + urllib.parse.quote(ref_id)
    )
    items = d.get("orderedItems") or []
    if not items:
        raise ValueError(f"rijksmuseum:{ref_id} not found")
    return rijksmuseum_from_uri(items[0]["id"])


def rijksmuseum_search(query: str, limit: int) -> list[Candidate]:
    d = http_get_json(
        "https://data.rijksmuseum.nl/search/collection?imageAvailable=true&title="
        + urllib.parse.quote(query)
    )
    out: list[Candidate] = []
    for entry in (d.get("orderedItems") or [])[: limit * 2]:
        if len(out) >= limit:
            break
        try:
            out.append(rijksmuseum_from_uri(entry["id"]))
        except Exception:
            continue
    return out


def getty_from_hit(x: dict[str, Any], upgrade_image: bool = True) -> Candidate:
    man = x.get("manifest") or {}
    if not man.get("license", "").endswith("zero/1.0/") or not man.get("thumbUuid"):
        raise ValueError(f"getty:{x.get('object_number')} is not CC0 with IIIF image")
    producers = x.get("producers") or []
    creator = producers[0].get("primary_name", "Unknown") if producers else "Unknown"
    slug_path = x.get("slug_with_path") or ""
    obj_num = x.get("object_number") or x.get("id_manager_slug") or "work"
    title = (x.get("primary_name") or obj_num).strip()
    img_url = f"https://media.getty.edu/iiif/image/{man['thumbUuid']}/full/1800,/0/default.jpg"
    if upgrade_image and not url_ok(img_url):
        img_url = f"https://media.getty.edu/iiif/image/{man['thumbUuid']}/full/full/0/default.jpg"
    return Candidate(
        provider="getty",
        ref_id=obj_num,
        title_en=title,
        title_zh=title,
        creator=creator,
        date=(x.get("date_created") or "Date unknown").strip(),
        source="https://www.getty.edu/art/collection" + slug_path,
        license="CC0-1.0",
        attribution=None,
        image_url=img_url,
        image_slug=f"getty-{to_slug(x.get('id_manager_slug') or obj_num)}",
    )


def getty_resolve(ref_id: str) -> Candidate:
    d = http_get_json("https://www.getty.edu/art/collection/api/search?q=" + urllib.parse.quote(ref_id))
    hits = d.get("data") or []
    ref_low = ref_id.lower()
    exact = [
        x
        for x in hits
        if (x.get("object_number") or "").lower() == ref_low
        or (x.get("id_manager_slug") or "").lower() == ref_low
    ]
    pool = exact if exact else (hits[:1] if len(hits) == 1 else [])
    for x in pool:
        try:
            return getty_from_hit(x)
        except Exception:
            continue
    raise ValueError(f"getty:{ref_id} not found as an exact CC0 record")


def getty_search(query: str, limit: int) -> list[Candidate]:
    d = http_get_json("https://www.getty.edu/art/collection/api/search?q=" + urllib.parse.quote(query))
    out: list[Candidate] = []
    for x in d.get("data") or []:
        if len(out) >= limit:
            break
        try:
            out.append(getty_from_hit(x, upgrade_image=False))
        except Exception:
            continue
    return out


def colbase_from_hit(hit: dict[str, Any], upgrade_image: bool = True) -> Candidate:
    c = hit.get("common") or {}
    rights = (c.get("contentsRightsType") or "").lower()
    if rights not in {"ccby", "cc0", "pdm"}:
        raise ValueError(f"colbase:{c.get('id')} rightsType={rights!r} unsupported")
    urls = (c.get("contentsUrl") or []) + (c.get("thumbnailUrl") or [])
    if not urls:
        raise ValueError(f"colbase:{c.get('id')} has no image URL")
    img_url = urls[0]
    if upgrade_image:
        candidates: list[str] = []
        for raw_u in urls:
            if "/image/slideshow_s/" in raw_u:
                candidates.append(raw_u.replace("/image/slideshow_s/", "/image/slideshow_l/"))
            candidates.append(raw_u)
        picked = next((u for u in candidates if url_ok(u)), None)
        if not picked:
            raise ValueError(f"colbase:{c.get('id')} image URLs unreachable")
        img_url = picked

    link_url = c.get("linkUrl") or f"https://jpsearch.go.jp/item/{c.get('id')}"
    title_zh_jp = html.unescape((c.get("title") or "").strip())
    title_en = html.unescape((c.get("titleEn") or title_zh_jp or c.get("id")).strip())
    item_code = hit.get("cobas-2-s") or c.get("id") or "item"

    contributors = c.get("contributor") or []
    creator = contributors[1] if len(contributors) > 1 else (contributors[0] if contributors else "Unknown")
    creator = html.unescape(re.sub(r"^By\s+", "", creator).strip())
    temporals = c.get("temporal") or []
    date = html.unescape((temporals[1] if len(temporals) > 1 else (temporals[0] if temporals else "Date unknown")).strip())

    is_cc0 = rights in {"cc0", "pdm"}
    license_id = "CC0-1.0" if is_cc0 else "CC-BY-4.0"
    attribution = None if is_cc0 else f"Source: ColBase ({link_url})"
    m_prov = re.search(r"/collection_items/([^/]+)/", link_url)
    provider_code = m_prov.group(1).lower() if m_prov else to_slug(c.get("provider", "nich"), fallback="nich")
    return Candidate(
        provider="colbase",
        ref_id=f"{provider_code}/{item_code}",
        title_en=title_en,
        title_zh=title_zh_jp or title_en,
        creator=creator,
        date=date,
        source=link_url,
        license=license_id,
        attribution=attribution,
        image_url=img_url,
        image_slug=f"colbase-{to_slug(f'{provider_code}-{item_code}')}",
    )


def colbase_resolve(ref_id: str) -> Candidate:
    needle = ref_id.split("/")[-1]
    d = http_get_json(
        "https://jpsearch.go.jp/api/item/search/jps-cross?f-db=cobas&f-contents=internet&size=20&keyword="
        + urllib.parse.quote(f'"{needle}"')
    )
    hits = d.get("list") or []
    exact = [
        h
        for h in hits
        if (h.get("cobas-2-s") or "").lower() == needle.lower()
        or (h.get("id") or "").lower() == ref_id.lower()
        or (h.get("common", {}).get("linkUrl") or "").lower().endswith("/" + ref_id.lower())
    ]
    for h in exact:
        try:
            return colbase_from_hit(h)
        except Exception:
            continue
    raise ValueError(f"colbase:{ref_id} not found as an exact open-access item")


def colbase_search(query: str, limit: int) -> list[Candidate]:
    d = http_get_json(
        f"https://jpsearch.go.jp/api/item/search/jps-cross?f-db=cobas&f-contents=internet&size={limit * 2}&keyword="
        + urllib.parse.quote(query)
    )
    out: list[Candidate] = []
    for h in d.get("list") or []:
        if len(out) >= limit:
            break
        try:
            out.append(colbase_from_hit(h, upgrade_image=False))
        except Exception:
            continue
    return out


def smithsonian_from_row(row: dict[str, Any]) -> Candidate:
    c = row.get("content") or {}
    dnr = c.get("descriptiveNonRepeating") or {}
    ft = c.get("freetext") or {}
    media_list = (dnr.get("online_media") or {}).get("media") or []

    chosen: dict[str, Any] | None = None
    for m in media_list:
        mtype = (m.get("type") or "").lower()
        access = ((m.get("usage") or {}).get("access") or "").upper()
        if mtype == "images" and access == "CC0" and (m.get("content") or m.get("idsId")):
            chosen = m
            break
    if not chosen:
        raise ValueError(f"smithsonian:{row.get('url') or row.get('id')} has no CC0 image media")

    if chosen.get("idsId"):
        img_url = f"https://ids.si.edu/ids/deliveryService?id={urllib.parse.quote(str(chosen['idsId']))}&max=1800"
    else:
        img_url = str(chosen["content"]).strip()
        if "ids.si.edu/ids/deliveryService" in img_url and "max=" not in img_url:
            img_url += ("&" if "?" in img_url else "?") + "max=1800"

    raw_title = (dnr.get("title") or {}).get("content") or row.get("title") or row.get("id") or "Untitled"
    title = html.unescape(re.sub(r"<[^>]+>", "", str(raw_title))).strip()

    names = ft.get("name") or []
    preferred_names = [
        n.get("content", "").strip()
        for n in names
        if n.get("content") and not any(bad in (n.get("label") or "").lower() for bad in ("donor", "collector", "owner"))
    ]
    creator = preferred_names[0] if preferred_names else ""
    if not creator:
        places = [p.get("content", "").strip() for p in (ft.get("place") or []) if p.get("content")]
        creator = places[0] if places else str(dnr.get("data_source") or "Smithsonian Institution")
    creator = html.unescape(re.sub(r"<[^>]+>", "", creator)).strip()

    dates = ft.get("date") or []
    preferred_dates = [
        d.get("content", "").strip()
        for d in dates
        if d.get("content") and "accession" not in (d.get("label") or "").lower()
    ]
    date = preferred_dates[0] if preferred_dates else (dates[0].get("content", "").strip() if dates and dates[0].get("content") else "Date unknown")
    date = html.unescape(re.sub(r"<[^>]+>", "", date)).strip()

    url_id = str(row.get("url") or dnr.get("record_ID") or row.get("id") or "item")
    rec_slug = url_id.removeprefix("edanmdm:")

    src = str(dnr.get("record_link") or dnr.get("guid") or "").strip()
    if src.startswith("http://") and any(host in src for host in ("n2t.net/", ".si.edu/")):
        src = "https://" + src[7:]
    if not is_valid_https(src):
        src = f"https://collections.si.edu/search/detail/{urllib.parse.quote(url_id)}"

    return Candidate(
        provider="smithsonian",
        ref_id=url_id,
        title_en=title,
        title_zh=title,
        creator=creator,
        date=date,
        source=src,
        license="CC0-1.0",
        attribution=None,
        image_url=img_url,
        image_slug=f"si-{to_slug(rec_slug)}",
    )


def _si_get_json(url: str) -> Any:
    try:
        return http_get_json(url)
    except urllib.error.HTTPError as exc:
        if exc.code == 429:
            raise RuntimeError(
                "Smithsonian Open Access API rate limit reached (HTTP 429). "
                "Register a free key at https://api.data.gov/signup and pass --si-key or set SMITHSONIAN_API_KEY."
            ) from exc
        raise


def smithsonian_resolve(ref_id: str) -> Candidate:
    qid = ref_id if (":" in ref_id or ref_id.startswith(("ld1-", "sro-"))) else f"edanmdm:{ref_id}"
    d = _si_get_json(
        f"https://api.si.edu/openaccess/api/v1.0/content/{urllib.parse.quote(qid)}?api_key={urllib.parse.quote(smithsonian_api_key())}"
    )
    resp = d.get("response")
    if not isinstance(resp, dict):
        raise ValueError(f"smithsonian:{ref_id} returned empty response")
    return smithsonian_from_row(resp)


def smithsonian_search(query: str, limit: int) -> list[Candidate]:
    rows_n = min(max(limit * 3, 10), 50)
    d = _si_get_json(
        f"https://api.si.edu/openaccess/api/v1.0/category/art_design/search?rows={rows_n}&api_key={urllib.parse.quote(smithsonian_api_key())}&q="
        + urllib.parse.quote(query)
    )
    out: list[Candidate] = []
    for row in (d.get("response") or {}).get("rows") or []:
        if len(out) >= limit:
            break
        try:
            out.append(smithsonian_from_row(row))
        except Exception:
            continue
    return out


PROVIDERS = {
    "met": (met_search, met_resolve),
    "cleveland": (cleveland_search, cleveland_resolve),
    "rijksmuseum": (rijksmuseum_search, rijksmuseum_resolve),
    "getty": (getty_search, getty_resolve),
    "colbase": (colbase_search, colbase_resolve),
    "smithsonian": (smithsonian_search, smithsonian_resolve),
}


def sniff_image_ext(raw: bytes) -> str:
    if raw[:4] == b"RIFF" and raw[8:12] == b"WEBP":
        return "webp"
    if raw[:8] == b"\x89PNG\r\n\x1a\n":
        return "png"
    if raw[:3] == b"\xff\xd8\xff":
        return "jpg"
    raise ValueError("Unsupported original image format (expected JPEG, PNG or WebP)")


def validate_original_bytes(raw: bytes, hint_name: str = "") -> tuple[bytes, str, tuple[int, int]]:
    if len(raw) > MAX_ORIGINAL_BYTES:
        raise ValueError(f"Original image exceeds 20 MiB ({len(raw)} bytes)")
    sniffed = sniff_image_ext(raw)
    hint_ext = Path(hint_name).suffix.lower().lstrip(".")
    ext = "jpeg" if sniffed == "jpg" and hint_ext == "jpeg" else sniffed
    try:
        with Image.open(io.BytesIO(raw)) as im:
            size = im.size
    except Exception as exc:
        raise ValueError(f"Invalid original image: {exc}") from exc
    return raw, ext, size


def fetch_original(url: str) -> tuple[bytes, str, tuple[int, int]]:
    """Download and keep the original image bytes without resizing or transcoding."""
    raw = http_get_bytes(url, timeout=35)
    hint = urllib.parse.urlsplit(url).path
    return validate_original_bytes(raw, hint)


def load_local_original(path_str: str) -> tuple[bytes, str, tuple[int, int]]:
    """Read a local unmodified image file and keep its exact bytes and format."""
    p = Path(path_str).expanduser()
    if not p.is_file():
        raise ValueError(f"Local file not found: {p}")
    return validate_original_bytes(p.read_bytes(), p.name)


def ensure_unique_filename(stem: str, ext: str, digest: str) -> str:
    candidate = f"{stem}.{ext}"
    dest = ART_DIR / candidate
    if dest.exists():
        existing_hash = hashlib.sha256(dest.read_bytes()).hexdigest()
        if existing_hash != digest:
            return f"{stem}-{digest[:8]}.{ext}"
    return candidate


def save_thumb(raw: bytes, image_filename: str, max_dim: int = 480, quality: int = 76) -> Path:
    """Create a lightweight 480px WebP thumbnail under public/thumbs/ without altering art/ bytes."""
    im = ImageOps.exif_transpose(Image.open(io.BytesIO(raw)))
    im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
    w, h = im.size
    if max(w, h) > max_dim:
        scale = max_dim / max(w, h)
        im = im.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.Resampling.LANCZOS)
    stem = Path(image_filename).stem
    dest = THUMBS_DIR / f"{stem}.webp"
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=quality, method=6)
    return dest


def save_webp_from_bytes(
    raw: bytes, slug_stem: str, known_hashes: dict[str, str], max_dim: int, quality: int
) -> tuple[str | None, str, str, tuple[int, int], float]:
    im = ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert("RGB")
    w, h = im.size
    ratio = max(w / max(h, 1), h / max(w, 1))
    if ratio > 5:
        print(f"  [warn] extreme aspect ratio {w}x{h} ({ratio:.1f}:1) for {slug_stem}.webp")
    if max(w, h) > max_dim:
        scale = max_dim / max(w, h)
        im = im.resize((round(w * scale), round(h * scale)), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "WEBP", quality=quality, method=6)
    webp_bytes = buf.getvalue()
    digest = hashlib.sha256(webp_bytes).hexdigest()
    filename = ensure_unique_filename(slug_stem, "webp", digest)
    if digest in known_hashes and known_hashes[digest] != filename:
        return None, filename, digest, im.size, round(len(webp_bytes) / 1024, 1)
    dest = ART_DIR / filename
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(webp_bytes)
    return filename, filename, digest, im.size, round(len(webp_bytes) / 1024, 1)


def download_webp(
    url: str, slug_stem: str, known_hashes: dict[str, str], max_dim: int, quality: int
) -> tuple[str | None, str, str, tuple[int, int], float]:
    return save_webp_from_bytes(http_get_bytes(url, timeout=35), slug_stem, known_hashes, max_dim, quality)


def parse_ref(raw: str) -> tuple[str, str]:
    if ":" not in raw:
        raise ValueError(f"Expected <provider>:<id>, got {raw!r}")
    provider, ref_id = raw.split(":", 1)
    provider = provider.strip().lower()
    if provider not in PROVIDERS:
        raise ValueError(f"Unsupported provider {provider!r}; choose from {', '.join(PROVIDERS)}")
    return provider, ref_id.strip()


def candidate_from_manual(spec: dict[str, Any], museum_slug: str = "") -> Candidate:
    image_url = str(spec.get("image_url") or "").strip()
    local_file = str(spec.get("local_file") or "").strip() or None
    source = str(spec.get("source") or "").strip()
    if not (image_url or local_file) or not source:
        raise ValueError("Manual entry requires source and either image_url or local_file")
    if not is_valid_https(source):
        raise ValueError("Manual entry source must be an HTTPS URL")
    if image_url and not is_valid_https(image_url):
        raise ValueError("Manual entry image_url must be an HTTPS URL")
    license_id = str(spec.get("license") or "").strip()
    if license_id not in ALLOWED_LICENSES:
        raise ValueError(
            f"Manual entry license must be one of {sorted(ALLOWED_LICENSES)}, got {license_id!r}"
        )
    title_en = str(spec.get("title_en") or "Untitled work").strip()
    title_zh = str(spec.get("title_zh") or title_en).strip()
    raw_slug = str(spec.get("image_slug") or spec.get("ref_id") or title_en)
    base_slug = to_slug(raw_slug, fallback="")
    if not base_slug:
        prefix = f"{museum_slug}-" if museum_slug else ""
        base_slug = f"{prefix}item"
    return Candidate(
        provider="manual",
        ref_id=str(spec.get("ref_id") or base_slug),
        title_en=title_en,
        title_zh=title_zh,
        creator=str(spec.get("creator") or "Unknown").strip(),
        date=str(spec.get("date") or "Date unknown").strip(),
        source=source,
        license=license_id,
        attribution=spec.get("attribution"),
        rights=spec.get("rights"),
        image_url=image_url,
        local_file=local_file,
        image_slug=base_slug,
    )


def cmd_search(args: argparse.Namespace) -> int:
    provider = args.provider.lower()
    if provider not in PROVIDERS:
        print(f"Unsupported provider {provider!r}; choose from {', '.join(PROVIDERS)}", file=sys.stderr)
        return 2
    search_fn, _ = PROVIDERS[provider]
    try:
        results = search_fn(args.query, args.limit)
    except RuntimeError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    if not results:
        print("No open-access matches found.")
        return 0
    for c in results:
        print(f"{c.provider}:{c.ref_id} | {c.license} | {c.title_en} | {c.creator} | {c.date}")
        print(f"  source: {c.source}")
    return 0


def cmd_fetch(args: argparse.Namespace) -> int:
    if not SLUG_RE.match(args.museum):
        print(f"Invalid --museum slug: {args.museum}", file=sys.stderr)
        return 2
    if not SLUG_RE.match(args.exhibition):
        print(f"Invalid --exhibition slug: {args.exhibition}", file=sys.stderr)
        return 2

    specs: list[dict[str, Any]] = []
    if args.batch:
        raw_batch = json.loads(Path(args.batch).read_text(encoding="utf-8"))
        for entry in raw_batch:
            specs.append({"ref": entry} if isinstance(entry, str) else dict(entry))
    for r in args.refs:
        specs.append({"ref": r})
    if args.image_url or args.local_file:
        if not args.source or not args.license:
            print("Single manual/MUSEUM-TERMS fetch requires --source and --license alongside --image-url or --local-file.", file=sys.stderr)
            return 2
        specs.append(
            {
                "image_url": args.image_url or "",
                "local_file": args.local_file or "",
                "source": args.source,
                "license": args.license,
                "attribution": args.attribution,
                "rights": args.rights,
                "title_en": args.title_en or "Untitled work",
                "title_zh": args.title_zh or args.title_en or "未命名作品",
                "creator": args.creator or "Unknown",
                "date": args.date or "Date unknown",
                "text_en": args.text_en or "",
                "text_zh": args.text_zh or "",
                "image_slug": args.image_slug or "",
            }
        )
    if not specs:
        print("Provide at least one <provider>:<id>, --batch file, or --image-url/--local-file.", file=sys.stderr)
        return 2

    known_sources, known_hashes = load_catalog_index()
    exh_dir = MUSEUMS_DIR / args.museum / args.exhibition
    museum_json = MUSEUMS_DIR / args.museum / "museum.json"
    exh_json = exh_dir / "exhibition.json"

    if exh_json.exists():
        exhibition = json.loads(exh_json.read_text(encoding="utf-8"))
    else:
        exhibition = {
            "title": [
                args.title_en or args.exhibition.replace("-", " ").title(),
                args.title_zh or "待命名展览",
            ],
            "theme": args.theme,
            "items": [],
        }

    existing_sources = {normalize_source(x.get("source", "")) for x in exhibition["items"]}
    added_items: list[dict[str, Any]] = []
    license_notes: list[str] = []

    for spec in specs:
        ref_label = str(spec.get("ref") or spec.get("source") or "entry")
        try:
            manual = bool((spec.get("image_url") or spec.get("local_file")) and spec.get("source"))
            if manual:
                cand = candidate_from_manual(spec, museum_slug=args.museum)
                ref_label = str(spec.get("ref") or cand.ref_id)
            else:
                provider, ref_id = parse_ref(spec["ref"])
                _, resolve_fn = PROVIDERS[provider]
                cand = resolve_fn(ref_id)
                ref_label = spec["ref"]

            attribution = str(spec.get("attribution") or cand.attribution or "").strip() or None
            rights = str(spec.get("rights") or cand.rights or "").strip() or None
            if cand.license != "CC0-1.0" and not attribution:
                raise ValueError(f"{ref_label}: {cand.license} requires attribution")
            if rights and not is_valid_https(rights):
                raise ValueError(f"{ref_label}: rights/terms URL must be HTTPS")
            if cand.license in RIGHTS_REQUIRED_LICENSES and not rights:
                raise ValueError(f"{ref_label}: {cand.license} requires a rights/license/evidence URL")

            norm = normalize_source(cand.source)
            if norm in existing_sources:
                print(f"[skip] {ref_label} already in {args.museum}/{args.exhibition}")
                continue

            if norm in known_sources:
                hit = known_sources[norm]
                if not args.reuse:
                    print(
                        f"[dup]  {ref_label} already exists in {hit['exhibition']} "
                        f"({hit['item']['image']}). Pass --reuse to link it without re-downloading."
                    )
                    continue
                item = dict(hit["item"])
                print(f"[reuse] {ref_label} -> {item['image']} (from {hit['exhibition']})")
            else:
                if args.dry_run:
                    ext = "webp"
                    note_mode = cand.license
                    if cand.license == "MUSEUM-TERMS":
                        src_path = cand.local_file or urllib.parse.urlsplit(cand.image_url).path
                        url_ext = Path(src_path).suffix.lower().lstrip(".")
                        ext = url_ext if url_ext in ORIGINAL_EXTS else "<original>"
                        note_mode = f"{cand.license} (original bytes preserved)"
                    filename = f"{cand.image_slug}.{ext}"
                    print(f"[dry-run] {ref_label} -> {filename} | {note_mode} | {cand.title_en}")
                    continue

                if cand.license == "MUSEUM-TERMS":
                    if cand.local_file:
                        raw, ext, size = load_local_original(cand.local_file)
                    else:
                        raw, ext, size = fetch_original(cand.image_url)
                    digest = hashlib.sha256(raw).hexdigest()
                    filename = ensure_unique_filename(cand.image_slug, ext, digest)
                    if digest in known_hashes and known_hashes[digest] != filename:
                        print(
                            f"[dup-bytes] {ref_label} matches existing image {known_hashes[digest]} (skipped {filename})."
                        )
                        continue
                    dest = ART_DIR / filename
                    dest.parent.mkdir(parents=True, exist_ok=True)
                    dest.write_bytes(raw)
                    save_thumb(raw, filename)
                    kb = round(len(raw) / 1024, 1)
                    known_hashes[digest] = filename
                    print(f"[saved] {filename} ({size[0]}x{size[1]}, {kb} KB) | {cand.license} · original bytes")
                else:
                    if cand.local_file:
                        raw, _, _ = load_local_original(cand.local_file)
                        saved_name, dupe_name, digest, size, kb = save_webp_from_bytes(
                            raw, cand.image_slug, known_hashes, args.max_dim, args.quality
                        )
                    else:
                        saved_name, dupe_name, digest, size, kb = download_webp(
                            cand.image_url, cand.image_slug, known_hashes, args.max_dim, args.quality
                        )
                    if saved_name is None:
                        print(
                            f"[dup-bytes] {ref_label} matches existing image {known_hashes[digest]} (skipped {dupe_name})."
                        )
                        continue
                    filename = saved_name
                    save_thumb((ART_DIR / filename).read_bytes(), filename)
                    known_hashes[digest] = filename
                    print(f"[saved] {filename} ({size[0]}x{size[1]}, {kb} KB) | {cand.license}")

                item = {
                    "title": [
                        spec.get("title_en") or cand.title_en,
                        spec.get("title_zh") or cand.title_zh,
                    ],
                    "creator": spec.get("creator") or cand.creator,
                    "date": spec.get("date") or cand.date,
                    "image": filename,
                    "source": cand.source,
                    "license": cand.license,
                    "text": [
                        spec.get("text_en") or "TODO: Add a 2-3 sentence viewing prompt.",
                        spec.get("text_zh") or "TODO：请看图补充 2–3 句引导观察局部细节的导览词。",
                    ],
                }
                if attribution:
                    item["attribution"] = attribution
                if rights:
                    item["rights"] = rights
                note = f"- `{filename}` · {cand.license} · {cand.source}"
                if attribution:
                    note += f" · attribution: {attribution}"
                if rights:
                    note += f" · rights: {rights}"
                license_notes.append(note)

            existing_sources.add(norm)
            added_items.append(item)
            known_sources[norm] = {"exhibition": f"{args.museum}/{args.exhibition}", "item": item}
        except Exception as exc:
            if not args.skip_errors:
                raise
            print(f"[err]  {ref_label}: {exc}")
            continue

    if args.dry_run or not added_items:
        return 0

    if not museum_json.exists():
        museum_json.parent.mkdir(parents=True, exist_ok=True)
        m_data = {
            "name": [args.museum_en or args.museum.replace("-", " ").title(), args.museum_zh or "待补充馆名"],
            "city": [args.city_en or "City", args.city_zh or "城市"],
        }
        museum_json.write_text(json.dumps(m_data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"[wrote] {museum_json.relative_to(ROOT)}")

    exhibition["items"].extend(added_items)
    exh_dir.mkdir(parents=True, exist_ok=True)
    exh_json.write_text(json.dumps(exhibition, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[wrote] {exh_json.relative_to(ROOT)} (+{len(added_items)} works)")

    if license_notes:
        print("\nAdd these provenance entries to ASSET_LICENSES.md:")
        print("\n".join(license_notes))
    print("\nNext: polish any TODO prompts, update ASSET_LICENSES.md, then run `npm run check && npm run build`.")
    return 0


def cmd_thumbs(args: argparse.Namespace) -> int:
    if not ART_DIR.exists():
        print("public/art does not exist.", file=sys.stderr)
        return 1
    created = 0
    skipped = 0
    total_bytes = 0
    for src in sorted(ART_DIR.iterdir()):
        if not src.is_file() or src.suffix.lower().lstrip(".") not in ORIGINAL_EXTS:
            continue
        dest = THUMBS_DIR / f"{src.stem}.webp"
        if dest.exists() and not args.force:
            skipped += 1
            total_bytes += dest.stat().st_size
            continue
        save_thumb(src.read_bytes(), src.name, max_dim=args.max_dim, quality=args.quality)
        created += 1
        total_bytes += dest.stat().st_size
    print(f"Thumbnails complete: created={created}, existing={skipped}, total_mb={total_bytes / 1048576:.2f}")
    return 0


def cmd_met_csv(args: argparse.Namespace) -> int:
    csv_path = Path(args.csv).expanduser()
    if args.download and not csv_path.exists():
        print("Downloading MetObjects.csv (~300 MB) from media.githubusercontent.com...")
        csv_path.parent.mkdir(parents=True, exist_ok=True)
        url = "https://media.githubusercontent.com/media/metmuseum/openaccess/master/MetObjects.csv"
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=180) as resp, csv_path.open("wb") as fh:
            while chunk := resp.read(1024 * 256):
                fh.write(chunk)
    if not csv_path.is_file():
        print(f"MetObjects.csv not found at {csv_path}. Pass --download or download it first.", file=sys.stderr)
        return 2

    known_sources, _ = load_catalog_index()
    matches: list[str] = []
    with csv_path.open("r", encoding="utf-8-sig", newline="") as fh:
        for row in csv.DictReader(fh):
            if (row.get("Is Public Domain") or "").strip().lower() != "true":
                continue
            oid = (row.get("Object ID") or "").strip()
            if not oid:
                continue
            if args.exclude_existing and f"met:{oid}" in known_sources:
                continue
            if args.culture and args.culture.lower() not in (row.get("Culture") or "").lower():
                continue
            if args.classification and args.classification.lower() not in (row.get("Classification") or "").lower():
                continue
            if args.department and args.department.lower() not in (row.get("Department") or "").lower():
                continue
            if args.medium and args.medium.lower() not in (row.get("Medium") or "").lower():
                continue
            if args.query:
                hay = " ".join(row.get(k) or "" for k in ("Title", "Object Name", "Artist Display Name", "Tags", "Period")).lower()
                if args.query.lower() not in hay:
                    continue
            matches.append(f"met:{oid}")
            if len(matches) >= args.limit:
                break

    if args.out:
        out_path = Path(args.out).expanduser()
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(matches, indent=2) + "\n", encoding="utf-8")
        print(f"Wrote {len(matches)} met refs to {out_path}")
    else:
        for ref in matches:
            print(ref)
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="OpenMuseum local curation CLI")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_search = sub.add_parser("search", help="Search open-access works in a museum API")
    p_search.add_argument("provider", choices=sorted(PROVIDERS))
    p_search.add_argument("query", help="Search keywords")
    p_search.add_argument("--limit", type=int, default=5)
    p_search.add_argument("--si-key", help="Optional api.data.gov key for Smithsonian Open Access (defaults to SMITHSONIAN_API_KEY env or DEMO_KEY)")
    p_search.set_defaults(func=cmd_search)

    p_fetch = sub.add_parser("fetch", help="Fetch artworks into an exhibition")
    p_fetch.add_argument("refs", nargs="*", help="Work references like met:45434 cleveland:136510 colbase:tnm/QB-2356 smithsonian:fsg_F1961.33a-b")
    p_fetch.add_argument(
        "--batch",
        help=(
            "JSON file containing a list of refs or objects. Manual objects may "
            "provide image_url, source, license, title_en, title_zh, creator, "
            "date, attribution, rights and image_slug; CC-BY-SA-3.0, CC-BY-SA-4.0, "
            "MUSEUM-TERMS and PUBLIC-DOMAIN require attribution and an HTTPS "
            "rights/license/evidence URL."
        ),
    )
    p_fetch.add_argument("--museum", required=True, help="Target museum slug (e.g. tokyo-national-museum)")
    p_fetch.add_argument("--exhibition", required=True, help="Target exhibition slug (e.g. ukiyo-e)")
    p_fetch.add_argument("--theme", choices=THEMES, default="jade")
    p_fetch.add_argument("--museum-en")
    p_fetch.add_argument("--museum-zh")
    p_fetch.add_argument("--city-en")
    p_fetch.add_argument("--city-zh")
    p_fetch.add_argument("--title-en")
    p_fetch.add_argument("--title-zh")
    p_fetch.add_argument("--image-url", help="Direct HTTPS image URL for a manual/MUSEUM-TERMS entry")
    p_fetch.add_argument("--local-file", help="Local unmodified image file path (preserves exact bytes for MUSEUM-TERMS)")
    p_fetch.add_argument("--source", help="Collection record HTTPS URL (with --image-url or --local-file)")
    p_fetch.add_argument("--license", choices=sorted(ALLOWED_LICENSES), help="License for manual entry")
    p_fetch.add_argument("--attribution", help="Attribution text (required for non-CC0 works)")
    p_fetch.add_argument("--rights", help="Rights/license/evidence HTTPS URL (required for CC-BY-SA / MUSEUM-TERMS / PUBLIC-DOMAIN)")
    p_fetch.add_argument("--creator")
    p_fetch.add_argument("--date")
    p_fetch.add_argument("--text-en")
    p_fetch.add_argument("--text-zh")
    p_fetch.add_argument("--image-slug")
    p_fetch.add_argument("--max-dim", type=int, default=1800, help="Max dimension for WebP conversion (ignored for MUSEUM-TERMS)")
    p_fetch.add_argument("--quality", type=int, default=88, help="WebP quality (ignored for MUSEUM-TERMS)")
    p_fetch.add_argument("--reuse", action="store_true", help="Reuse existing catalog assets when source already exists")
    p_fetch.add_argument("--skip-errors", action="store_true", help="Continue processing batch items if one item fails to resolve/download")
    p_fetch.add_argument("--si-key", help="Optional api.data.gov key for Smithsonian Open Access (defaults to SMITHSONIAN_API_KEY env or DEMO_KEY)")
    p_fetch.add_argument("--dry-run", action="store_true", help="Verify metadata & licenses without writing files")
    p_fetch.set_defaults(func=cmd_fetch)

    p_thumbs = sub.add_parser("thumbs", help="Generate missing 480px WebP thumbnails in public/thumbs/")
    p_thumbs.add_argument("--max-dim", type=int, default=480)
    p_thumbs.add_argument("--quality", type=int, default=76)
    p_thumbs.add_argument("--force", action="store_true", help="Regenerate existing thumbnails")
    p_thumbs.set_defaults(func=cmd_thumbs)

    p_met = sub.add_parser("met-csv", help="Filter public-domain Object IDs from offline MetObjects.csv")
    p_met.add_argument("--csv", required=True, help="Path to local MetObjects.csv")
    p_met.add_argument("--download", action="store_true", help="Download MetObjects.csv (~300 MB) if missing")
    p_met.add_argument("--culture")
    p_met.add_argument("--classification")
    p_met.add_argument("--department")
    p_met.add_argument("--medium")
    p_met.add_argument("--query")
    p_met.add_argument("--limit", type=int, default=30)
    p_met.add_argument("--exclude-existing", action="store_true", help="Skip met:<id> already in OpenMuseum")
    p_met.add_argument("--out", help="Write matching refs JSON file for `curate.py fetch --batch`")
    p_met.set_defaults(func=cmd_met_csv)

    args = parser.parse_args()
    global SI_API_KEY
    SI_API_KEY = getattr(args, "si_key", None)
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
