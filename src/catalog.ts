export type Pair = [string, string];
export const themes = {
  canopy: ["Canopy and stone", "丛林与石阶"],
  jade: ["Jade mountains", "青山墨韵"],
  nile: ["Nile sunset", "尼罗落日"],
  salon: ["Velvet salon", "绛红画廊"],
} satisfies Record<string, Pair>;
export type Theme = keyof typeof themes;
export const licenses = {
  "CC0-1.0": ["CC0 1.0 · Public Domain", "CC0 1.0 · 公共领域"],
  "CC-BY-4.0": ["CC BY 4.0 · Attribution", "CC BY 4.0 · 署名授权"],
  "CC-BY-SA-4.0": [
    "CC BY-SA 4.0 · ShareAlike",
    "CC BY-SA 4.0 · 署名-相同方式共享",
  ],
  "CC-BY-SA-3.0": [
    "CC BY-SA 3.0 · ShareAlike",
    "CC BY-SA 3.0 · 署名-相同方式共享",
  ],
  "MUSEUM-TERMS": [
    "Museum terms · attribution required",
    "馆方条款 · 需注明出处",
  ],
  "PUBLIC-DOMAIN": ["Public domain · verified", "公有领域 · 已核实"],
} satisfies Record<string, Pair>;
export type License = keyof typeof licenses;

export const needsRightsLink = (lic: string): boolean =>
  lic === "MUSEUM-TERMS" ||
  lic === "PUBLIC-DOMAIN" ||
  lic === "CC-BY-SA-3.0" ||
  lic === "CC-BY-SA-4.0";
export interface WorkView {
  image: string;
  label: Pair;
  source?: string;
  license?: License;
  attribution?: string;
  rights?: string;
}
export interface Work {
  title: Pair;
  creator: string;
  date: string;
  text: Pair;
  image: string;
  model?: string;
  method?: "scan" | "model";
  yaw?: number;
  source: string;
  license: License;
  attribution?: string;
  rights?: string;
  views?: WorkView[];
  review?: "pending";
}
export interface Museum {
  name: Pair;
  city: Pair;
}
export interface Exhibition {
  m: Museum;
  id: string;
  title: Pair;
  theme: Theme;
  items: Work[];
}
export interface ExhibitionSummary {
  id: string;
  m: Museum;
  title: Pair;
  theme: Theme;
  count: number;
  cover: Pick<Work, "title" | "image" | "model">;
}
export const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const validLink = (s: string) => {
  try {
    return new URL(s).protocol === "https:";
  } catch {
    return false;
  }
};
const trackingParams = new Set([
  "fbclid",
  "gclid",
  "searchfield",
  "ft",
  "offset",
  "pos",
  "rpp",
]);
export function normalizeSource(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    const u = new URL(trimmed);
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    const path = u.pathname.replace(/\/+$/, "") || "/";
    if (host === "metmuseum.org") {
      const m = path.match(/^\/art\/collection\/search\/(\d+)$/i);
      if (m) return "met:" + m[1];
    }
    if (host === "clevelandart.org") {
      const m = path.match(/^\/art\/([^/]+)$/i);
      if (m) return "cma:" + m[1].toLowerCase();
    }
    if (host === "nga.gov") {
      const m = path.match(
        /^\/(?:collection\/art-object-page\.(\d+)\.html|artworks\/(\d+))$/i,
      );
      if (m) return "nga:" + (m[1] || m[2]);
    }
    if (host === "getty.edu") {
      const m = path.match(/^\/art\/collection\/object\/([^/]+)$/i);
      if (m) return "getty:" + m[1].toLowerCase();
    }
    if (host === "rijksmuseum.nl") {
      const m = path.match(
        /^\/(?:en|nl)\/collecti(?:e|on)\/(?:object\/)?([^/?#]+)$/i,
      );
      if (m) {
        const code = m[1].split("--")[0];
        return "rijks:" + code.toLowerCase();
      }
    }
    if (host === "digitalarchive.npm.gov.tw") {
      const detail = path.match(/^\/collection\/detail(?:\/(\d+))?$/i);
      const id = detail?.[1] || u.searchParams.get("id");
      if (id) return "npm:" + id;
      if (/^\/antique\/content$/i.test(path)) {
        const uid = u.searchParams.get("uid");
        if (uid) return "npm:" + uid;
      }
    }
    const kept = [...u.searchParams.entries()]
      .filter(([k]) => {
        const lower = k.toLowerCase();
        return !lower.startsWith("utm_") && !trackingParams.has(lower);
      })
      .sort(([a], [b]) => a.localeCompare(b));
    const qs = kept.length
      ? "?" +
        kept
          .map(([k, v]) => encodeURIComponent(k) + "=" + encodeURIComponent(v))
          .join("&")
      : "";
    return `${u.protocol.toLowerCase()}//${host}${path.toLowerCase()}${qs}`;
  } catch {
    return trimmed.toLowerCase();
  }
}
export function validate(e: Exhibition, has: (path: string) => boolean) {
  const pair = (p: Pair) =>
    Array.isArray(p) &&
    p.length === 2 &&
    p.every((str) => typeof str === "string" && str.trim());
  if (
    !pair(e.m?.name) ||
    !pair(e.m.city) ||
    !pair(e.title) ||
    !Array.isArray(e.items) ||
    !e.items.length ||
    !Object.hasOwn(themes, e.theme) ||
    e.id.split("/").length !== 2 ||
    !e.id.split("/").every((s) => slug.test(s))
  )
    throw Error("Invalid exhibition: " + e.id);
  e.items.forEach((a, i) => {
    if (
      !pair(a.title) ||
      !pair(a.text) ||
      !a.creator?.trim() ||
      !a.date?.trim() ||
      !validLink(a.source) ||
      !Object.hasOwn(licenses, a.license) ||
      (a.attribution !== undefined && typeof a.attribution !== "string") ||
      (a.rights !== undefined &&
        (typeof a.rights !== "string" || !validLink(a.rights))) ||
      (a.license !== "CC0-1.0" && !a.attribution?.trim()) ||
      (needsRightsLink(a.license) && !a.rights?.trim()) ||
      !/^[a-zA-Z0-9_-]+\.(webp|jpe?g|png)$/i.test(a.image) ||
      !has("art/" + a.image) ||
      (a.model !== undefined &&
        (!/^[a-zA-Z0-9_-]+\.glb$/.test(a.model) ||
          !has("models/" + a.model))) ||
      (a.method !== undefined && !["scan", "model"].includes(a.method)) ||
      (a.yaw !== undefined && !Number.isFinite(a.yaw)) ||
      (a.views !== undefined &&
        (!Array.isArray(a.views) ||
          a.views.length < 2 ||
          a.views[0]?.image !== a.image ||
          !a.views.every((v) => {
            const lic = v.license ?? a.license;
            const attr = v.attribution ?? a.attribution;
            const rts = v.rights ?? a.rights;
            return (
              pair(v.label) &&
              /^[a-zA-Z0-9_-]+\.(webp|jpe?g|png)$/i.test(v.image) &&
              has("art/" + v.image) &&
              (v.source === undefined || validLink(v.source)) &&
              (v.license === undefined || Object.hasOwn(licenses, v.license)) &&
              (v.attribution === undefined ||
                typeof v.attribution === "string") &&
              (v.rights === undefined ||
                (typeof v.rights === "string" && validLink(v.rights))) &&
              (lic === "CC0-1.0" || !!attr?.trim()) &&
              (!needsRightsLink(lic) || !!rts?.trim())
            );
          }))) ||
      (a.review !== undefined && a.review !== "pending")
    )
      throw Error("Invalid work " + (i + 1) + " in " + e.id);
  });
}
// Only self-contained, static meshes. Check before giving untrusted files to a loader.
export function checkGLB(data: ArrayBuffer) {
  const b = new DataView(data);
  if (
    b.byteLength < 28 ||
    b.getUint32(0, true) !== 0x46546c67 ||
    b.getUint32(4, true) !== 2 ||
    b.getUint32(8, true) !== b.byteLength ||
    b.getUint32(16, true) !== 0x4e4f534a
  )
    throw Error("Invalid GLB");
  const length = b.getUint32(12, true);
  if (length > 8 * 1024 * 1024) throw Error("GLB metadata too large");
  const json = JSON.parse(
    new TextDecoder().decode(new Uint8Array(data, 20, length)),
  );
  if (
    !json.meshes?.length ||
    !json.nodes?.length ||
    json.nodes.length > 8192 ||
    [...(json.buffers || []), ...(json.images || [])].some(
      (entry) => entry.uri != null,
    ) ||
    json.extensionsRequired?.some(
      (name: string) =>
        ![
          "KHR_mesh_quantization",
          "EXT_meshopt_compression",
          "KHR_materials_unlit",
          "KHR_texture_transform",
        ].includes(name),
    ) ||
    json.extensionsUsed?.includes("KHR_draco_mesh_compression") ||
    json.buffers?.reduce(
      (n: number, o: { byteLength: number }) => n + o.byteLength,
      0,
    ) >
      256 * 1024 * 1024
  )
    throw Error("Unsupported GLB");
}
export const thumbPath = (image: string) =>
  "thumbs/" + image.replace(/\.(webp|jpe?g|png)$/i, ".webp");
export function thumbAsset(image: string, files?: Map<string, string>) {
  return (
    files?.get("art/" + image) ?? import.meta.env.BASE_URL + thumbPath(image)
  );
}
export function setThumb(
  img: HTMLImageElement,
  image: string,
  files?: Map<string, string>,
) {
  img.loading = "lazy";
  img.decoding = "async";
  img.onerror = () => {
    img.onerror = null;
    img.src = asset("art/" + image, files);
  };
  img.src = thumbAsset(image, files);
}
export function asset(path: string, files?: Map<string, string>) {
  return files?.get(path) ?? import.meta.env.BASE_URL + path;
}
