import "./studio.css";
import {
  asset,
  checkGLB,
  licenses,
  needsRightsLink,
  normalizeSource,
  setThumb,
  slug,
  themes,
  validLink,
  validate,
  type Exhibition,
  type License,
  type Work,
  type Pair,
  type Theme,
} from "./catalog";
import {
  type Draft,
  dbRequest,
  dhashDistance,
  exportZip,
  imageDHash,
  importZip,
  checkSize,
  imageExt,
  paths,
  sniffImage,
  toWebp,
} from "./draft";

let draft: Draft;
let library: Exhibition[];
let ready: Promise<void> | undefined;
let storage = true;
let busy = false;
let version = 0;
const urls = new Map<string, string>();
const dhashes = new Map<string, bigint>();
function fresh(museum: string): Draft {
  const sample = library.find((e) => e.id.startsWith(museum + "/"));
  return {
    selected: 0,
    assets: new Map(),
    e: {
      id: museum + "/my-exhibition",
      m: sample
        ? structuredClone(sample.m)
        : { name: ["", ""], city: ["", ""] },
      title: ["My exhibition", "我的展览"],
      theme: sample?.theme ?? "jade",
      items: [],
    },
  };
}
function blank(): Work {
  return {
    title: ["", ""],
    text: ["", ""],
    creator: "",
    date: "",
    source: "",
    license: "CC0-1.0",
    image: "",
  };
}
function sync() {
  const used = paths(draft.e.items);
  for (const [k, url] of urls)
    if (!used.has(k) || !draft.assets.has(k)) {
      URL.revokeObjectURL(url);
      urls.delete(k);
    }
  for (const [k, file] of draft.assets)
    if (!used.has(k)) draft.assets.delete(k);
    else if (!urls.has(k)) urls.set(k, URL.createObjectURL(file));
}
export function restore(catalog: Exhibition[]) {
  library = catalog;
  return (ready ??= (async () => {
    try {
      const data = await dbRequest((s) => s.get("current"));
      if (data) draft = data;
    } catch {
      storage = false;
    }
    draft ??= fresh(library[0].id.split("/")[0]);
    sync();
  })());
}
export function preview() {
  if (
    !draft.e.items.length ||
    draft.e.items.some(
      (a) =>
        !a.image ||
        !validLink(a.source) ||
        (a.license !== "CC0-1.0" && !a.attribution?.trim()) ||
        (needsRightsLink(a.license) && !validLink(a.rights ?? "")),
    )
  )
    return;
  return { e: draft.e, files: urls };
}
export function edit(root: HTMLElement, catalog: Exhibition[], lang: number) {
  const t = (a: string, b: string) => (lang ? b : a);
  const get = (id: string) => root.querySelector<HTMLElement>("#" + id)!;
  const input = (id: string) => get(id) as HTMLInputElement;
  let stale = false;
  let scope: "current" | "all" = "current";
  let query = "";
  const museums = new Map(catalog.map((x) => [x.id.split("/")[0], x.m]));
  const shared = paths(catalog.flatMap((e) => e.items));
  const pool: { e: Exhibition; w: Work; norm: string }[] = [];
  const seenImages = new Set<string>();
  const sourceIndex = new Map<string, { e: Exhibition; w: Work }>();
  const imageIndex = new Map<string, { e: Exhibition; w: Work }>();
  for (const e of catalog)
    for (const w of e.items) {
      const norm = normalizeSource(w.source);
      if (norm && !sourceIndex.has(norm)) sourceIndex.set(norm, { e, w });
      if (!imageIndex.has("art/" + w.image))
        imageIndex.set("art/" + w.image, { e, w });
      if (!seenImages.has(w.image)) {
        seenImages.add(w.image);
        pool.push({ e, w, norm });
      }
    }
  const saved = () =>
    storage
      ? t("Local draft", "本地草稿")
      : t(
          "Storage unavailable. Export before leaving.",
          "本机存储不可用，离开前请导出。",
        );
  function note(text: string, error = false, internal = false) {
    if (!internal) version++;
    const el = get("status");
    el.textContent = text;
    el.classList.toggle("error", error);
  }
  function save() {
    sync();
    const ticket = ++version;
    note(t("Saving…", "保存中…"), false, true);
    dbRequest((s) => s.put(draft, "current"))
      .then(() => (storage = true))
      .catch(() => (storage = false))
      .finally(() => {
        if (!stale && ticket === version) note(saved(), !storage, true);
      });
  }
  function confirmReset() {
    return (
      !draft.e.items.length ||
      confirm(
        t(
          "Replace this draft? Export it first to keep a copy.",
          "替换当前草稿？需要保留时请先导出。",
        ),
      )
    );
  }
  function selectWork(i: number) {
    draft.selected = i;
    render();
    save();
  }
  function changed() {
    save();
    refresh();
  }
  function field(
    parent: HTMLElement,
    label: string,
    value: string,
    assign: (v: string) => void,
    multiline = false,
  ) {
    const el = document.createElement("label");
    el.textContent = label;
    const box = document.createElement(multiline ? "textarea" : "input");
    box.value = value;
    box.maxLength = multiline ? 1600 : 180;
    box.oninput = () => {
      assign(box.value);
      changed();
    };
    el.append(box);
    parent.append(el);
    return box;
  }
  function bilingual(
    parent: HTMLElement,
    label: string,
    value: Pair,
    long = false,
  ) {
    const pair = document.createElement("div");
    pair.className = "duo";
    for (const i of lang ? [1, 0] : [0, 1])
      field(
        pair,
        label + (i ? " · 中文" : " · EN"),
        value[i],
        (s) => (value[i] = s),
        long,
      );
    parent.append(pair);
  }
  function findDuplicate(cur: Work) {
    const norm = normalizeSource(cur.source);
    if (norm) {
      const hit = sourceIndex.get(norm);
      if (
        hit &&
        (cur.image !== hit.w.image || draft.assets.has("art/" + cur.image))
      )
        return { kind: "source" as const, e: hit.e, w: hit.w };
    }
    const key = cur.image ? "art/" + cur.image : "";
    const curHash = key ? dhashes.get(key) : undefined;
    if (curHash !== undefined && draft.assets.has(key)) {
      let best: { dist: number; e?: Exhibition; w: Work } | undefined;
      for (const [otherKey, otherHash] of dhashes) {
        if (otherKey === key) continue;
        const dist = dhashDistance(curHash, otherHash);
        if (dist > 6) continue;
        const catHit = imageIndex.get(otherKey);
        if (catHit && (!best || dist < best.dist)) {
          best = { dist, e: catHit.e, w: catHit.w };
          continue;
        }
        const draftHit = draft.e.items.find(
          (o) => o !== cur && "art/" + o.image === otherKey,
        );
        if (draftHit && (!best || dist < best.dist))
          best = { dist, e: draft.e, w: draftHit };
      }
      if (best) return { kind: "image" as const, e: best.e, w: best.w };
    }
  }
  function applyReuse(cur: Work, target: Work) {
    cur.image = target.image;
    cur.source = target.source;
    if (!cur.creator.trim()) cur.creator = target.creator;
    if (!cur.date.trim()) cur.date = target.date;
    cur.license = target.license;
    if (target.attribution) cur.attribution = target.attribution;
    else delete cur.attribution;
    if (target.rights) cur.rights = target.rights;
    else delete cur.rights;
    if (target.model) {
      cur.model = target.model;
      cur.method = target.method;
      cur.yaw = target.yaw;
    } else {
      delete cur.model;
      delete cur.method;
      delete cur.yaw;
    }
    if (!cur.title[0].trim()) cur.title[0] = target.title[0];
    if (!cur.title[1].trim()) cur.title[1] = target.title[1];
    if (!cur.text[0].trim()) cur.text[0] = target.text[0];
    if (!cur.text[1].trim()) cur.text[1] = target.text[1];
    sync();
    render();
    save();
    note(
      t(
        "Reused existing collection asset. No duplicate upload needed.",
        "已一键复用馆藏现有素材，无需重复上传。",
      ),
    );
  }
  function updateDupNotice() {
    const box = root.querySelector<HTMLElement>("#dupNotice");
    const cur = draft.e.items[draft.selected];
    if (!box || !cur) return;
    const dup = findDuplicate(cur);
    if (!dup) {
      box.hidden = true;
      box.replaceChildren();
      return;
    }
    box.hidden = false;
    const msg = document.createElement("p");
    const title = dup.w.title[lang] || dup.w.title[1 - lang];
    const from = dup.e ? dup.e.m.name[lang] : t("this draft", "当前草稿");
    msg.textContent =
      dup.kind === "source"
        ? t(
            `This collection link already exists as “${title}” (${from}). Reuse the existing asset instead of uploading a duplicate:`,
            `馆藏库已收录相同来源的作品「${title}」（${from}），可直接复用现有高清图与档案：`,
          )
        : t(
            `This image closely matches “${title}” (${from}). Reuse it to avoid duplicates:`,
            `检测到图片与「${title}」（${from}）高度相似，建议直接复用以免重复上传：`,
          );
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "reuseWork";
    btn.textContent = t("Reuse existing work", "一键复用已有作品");
    btn.onclick = () => applyReuse(cur, dup.w);
    box.replaceChildren(msg, btn);
  }
  function issue() {
    const { e } = draft;
    const [museum, key] = e.id.split("/");
    if (!slug.test(museum) || !slug.test(key))
      return t(
        "Use lowercase letters, digits and single hyphens for IDs.",
        "目录名请用小写英文、数字和单个连字符。",
      );
    if (!existing() && museums.has(museum))
      return t("Museum ID already taken.", "该博物馆目录已存在，请换一个。");
    if (catalog.some((x) => x.id === e.id))
      return t(
        "This exhibition ID already exists.",
        "该展览目录已存在，请换一个。",
      );
    if ([...e.m.name, ...e.m.city, ...e.title].some((v) => !v.trim()))
      return t(
        "Complete the bilingual exhibition and museum details.",
        "请补全中英文馆名、城市和展名。",
      );
    if (!e.items.length) return t("Add your first work.", "请先添加一件作品。");
    for (const [i, o] of e.items.entries()) {
      const prefix = "#" + (i + 1) + " · ";
      if (!o.image) return prefix + t("Add a cover image.", "需要一张预览图。");
      if (!validLink(o.source))
        return prefix + t("Add the HTTPS source.", "请填写 HTTPS 来源链接。");
      if (o.license !== "CC0-1.0" && !o.attribution?.trim())
        return (
          prefix +
          t("Add attribution for non-CC0 works.", "非 CC0 作品请填写署名信息。")
        );
      if (needsRightsLink(o.license) && !validLink(o.rights ?? ""))
        return (
          prefix +
          t(
            "Add an HTTPS rights, license, or evidence link for CC BY-SA, museum-terms, or public-domain works.",
            "CC BY-SA、馆方条款或公有领域作品请填写 HTTPS 协议、条款或授权依据链接。",
          )
        );
      if ([...o.title, ...o.text, o.creator, o.date].some((v) => !v.trim()))
        return (
          prefix +
          t(
            "Complete titles, descriptions, creator and date.",
            "请补全中英文名称、导览、作者和年代。",
          )
        );
      const norm = normalizeSource(o.source);
      const hit = norm ? sourceIndex.get(norm) : undefined;
      if (hit && draft.assets.has("art/" + o.image) && o.image !== hit.w.image)
        return (
          prefix +
          t(
            "Source matches an existing library work. Reuse it instead of uploading a duplicate.",
            "来源链接与馆藏已有作品重复，请点击“一键复用已有作品”。",
          )
        );
    }
    validate(e, (p) => shared.has(p) || urls.has(p));
    return "";
  }
  function existing() {
    return (
      museums.has(draft.e.id.split("/")[0]) &&
      JSON.stringify(museums.get(draft.e.id.split("/")[0])) ===
        JSON.stringify(draft.e.m)
    );
  }
  async function task(action: () => Promise<void>) {
    if (busy) return;
    busy = true;
    root.inert = true;
    root.setAttribute("aria-busy", "true");
    note(t("Working…", "正在处理…"));
    try {
      await action();
    } catch (err) {
      note(
        t(
          "Could not process file. Check format and size.",
          "处理失败，请检查文件格式与大小。",
        ) +
          " " +
          String(err).slice(0, 90),
        true,
      );
    } finally {
      busy = false;
      root.inert = false;
      root.removeAttribute("aria-busy");
    }
  }
  function refresh() {
    const { e, selected } = draft,
      cur = e.items[selected];
    get("countWorks").textContent = String(e.items.length).padStart(2, "0");
    get("previewTitle").textContent = e.title[lang] || e.title[1 - lang];
    get("previewName").textContent =
      cur?.title[lang] ||
      cur?.title[1 - lang] ||
      t("Choose a work", "选择一件作品");
    const pic = get("sample") as HTMLImageElement;
    pic.hidden = !cur?.image;
    if (cur?.image) pic.src = asset("art/" + cur.image, urls);
    get("scene").style.backgroundImage =
      'url("' + asset("rooms/" + e.theme + ".webp") + '")';
    get("list").replaceChildren(
      ...e.items.map((o, i) => {
        const b = document.createElement("button");
        b.setAttribute("aria-current", String(i === selected));
        const title =
          o.title[lang] || o.title[1 - lang] || t("Untitled", "未命名");
        b.textContent = i + 1 + "　" + title;
        if (o.image) {
          let img = new Image();
          img.alt = "";
          setThumb(img, o.image, urls);
          b.prepend(img);
        }
        b.onclick = () => selectWork(i);
        return b;
      }),
    );
    updateDupNotice();
  }
  function renderLibrary(museum: string, hasMuseum: boolean) {
    const libEl = get("library");
    const q = query.trim().toLowerCase();
    const useAll = !hasMuseum || scope === "all" || q.length > 0;
    const list = useAll
      ? pool
      : catalog
          .filter((a) => a.id.startsWith(museum + "/"))
          .flatMap((e) => e.items.map((w) => ({ e, w, norm: "" })));
    const filtered = q
      ? list.filter(({ e, w }) =>
          [...w.title, ...e.m.name, ...e.m.city, w.creator, w.date]
            .join(" ")
            .toLowerCase()
            .includes(q),
        )
      : list;
    libEl.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.className = "library-empty";
      empty.textContent = t(
        "No matching works in this collection.",
        "当前筛选下没有匹配的馆藏作品。",
      );
      libEl.append(empty);
      return;
    }
    const add = (w: Work) => {
      draft.e.items.push(structuredClone(w));
      selectWork(draft.e.items.length - 1);
    };
    for (const { e, w } of filtered) {
      const b = document.createElement("button"),
        img = new Image();
      img.loading = "lazy";
      img.alt = w.title[lang];
      b.title = w.title[lang] + " · " + e.m.name[lang];
      img.onload = () => {
        const key = "art/" + w.image;
        if (!dhashes.has(key))
          imageDHash(img)
            .then((h) => {
              dhashes.set(key, h);
              if (!stale) updateDupNotice();
            })
            .catch(() => {});
      };
      setThumb(img, w.image);
      b.append(img);
      b.onclick = () => add(w);
      libEl.append(b);
    }
  }
  function render() {
    const { e, selected } = draft,
      cur = e.items[selected],
      [museum, key] = e.id.split("/");
    const hasMuseum = existing();
    if (!hasMuseum) scope = "all";
    root.innerHTML = `
 <div class="studio-head"><div><span class="tag">OpenMuseum　/　Studio</span><h2>${t("Curate an exhibition", "策展工作台")}</h2></div>
 <div class="commands"><button id="clearDraft">${t("New", "新建")}</button><label class="file">${t("Open ZIP", "打开 ZIP")}<input type="file" accept=".zip" id="openZip"/></label><button id="export">${t("Export ZIP", "导出 ZIP")}</button><button id="preview">${t("Visit preview →", "预览展厅 →")}</button></div></div>
 <div id="status" role="status"></div>
 <div class="designer">
 <section class="plan">
 <div id="scene"><img alt="" id="sample" hidden/><div><small id="previewTitle"></small><h3 id="previewName"></h3></div></div>
 <h3>${t("Sequence", "展品顺序")}　<small id="countWorks"></small></h3>
 <div id="list"></div>
 <button id="newWork">＋ ${t("Add my own work", "添加自己的作品")}</button>
 <h3>${t("Collection pool", "馆藏选件（支持跨馆复用）")}</h3>
 <div class="library-bar"><select id="libraryScope"></select><input id="librarySearch" type="search" placeholder="${t("Search title, museum, artist…", "搜索作品、博物馆、作者…")}"/></div>
 <div id="library"></div>
 <p>${t("Click any work to reuse it in your show without re-uploading. The first work is the cover.", "点击任意馆藏即可跨馆加入展览，无需重复上传。第一件作品将作为封面。")}</p>
 </section>
 <div class="sheet">
 <section><h3>01　${t("Exhibition", "展览设置")}</h3>
 <label>${t("Museum", "博物馆")}<select id="museum"></select></label>
 <div id="details"></div>
 <div class="themes"></div>
 </section>
 <section id="piece" hidden><div class="studio-head"><h3>02　${t("Work", "编辑作品")}　${selected + 1}</h3><div class="commands"><button id="up">↑</button><button id="down">↓</button><button id="remove">${t("Remove", "移除")}</button></div></div>
 <div id="workFields"></div>
 <div id="dupNotice" class="dup-notice" hidden></div>
 <div class="commands"><label class="file">${t("Choose image", "选择图片")}<input id="photoFile" type="file" accept="image/jpeg,image/webp,image/png"></label><label class="file">${t("Attach GLB", "添加 GLB")}<input type="file" id="modelFile" accept=".glb"></label><button id="detach">${t("Remove model", "移除模型")}</button></div>
 <p id="format"></p></section>
 <p>${t("One local draft per browser. Export a ZIP before switching devices. It includes new assets and links to existing collection files. Submit CC0, properly attributed CC BY 4.0, CC BY-SA 3.0/4.0 with attribution and license link, museum-terms assets with attribution and a rights link, or verified public-domain material with a rights/evidence link.", "每个浏览器保留一个本地草稿。换设备前请导出 ZIP。包内含新增素材，已有馆藏沿用站点文件。支持 CC0、规范署名的 CC BY 4.0、带署名与协议链接的 CC BY-SA 3.0/4.0、带署名与条款链接的馆方条款素材，以及带授权依据链接的已核实公有领域素材。")}</p>
 </div></div>`;
    note(saved(), !storage);
    const picker = get("museum") as HTMLSelectElement;
    for (const [id, m] of museums) picker.add(new Option(m.name[lang], id));
    picker.add(new Option(t("＋ New museum", "＋ 新博物馆"), ""));
    picker.value = hasMuseum ? museum : "";
    picker.onchange = () => {
      if (!confirmReset()) {
        render();
        return;
      }
      scope = picker.value ? "current" : "all";
      query = "";
      draft = fresh(picker.value);
      render();
      changed();
    };
    const scopeSelect = get("libraryScope") as HTMLSelectElement;
    if (hasMuseum)
      scopeSelect.add(new Option(t("Current museum", "当前博物馆"), "current"));
    scopeSelect.add(
      new Option(
        t(`All collections (${pool.length})`, `全站馆藏 (${pool.length})`),
        "all",
      ),
    );
    scopeSelect.value = hasMuseum ? scope : "all";
    scopeSelect.onchange = () => {
      scope = scopeSelect.value as "current" | "all";
      renderLibrary(museum, hasMuseum);
    };
    const searchInput = input("librarySearch");
    searchInput.value = query;
    searchInput.oninput = () => {
      query = searchInput.value;
      renderLibrary(museum, hasMuseum);
    };
    const details = get("details");
    if (!picker.value) {
      field(
        details,
        t("Museum ID", "博物馆目录名"),
        museum,
        (v) => (e.id = v.replaceAll("/", "") + "/" + e.id.split("/")[1]),
      );
      bilingual(details, t("Museum", "馆名"), e.m.name);
      bilingual(details, t("City", "城市"), e.m.city);
    }
    bilingual(details, t("Title", "展名"), e.title);
    field(
      details,
      t("Exhibition ID", "展览目录名"),
      key,
      (v) => (e.id = e.id.split("/")[0] + "/" + v.replaceAll("/", "")),
    );
    for (const k of Object.keys(themes) as Theme[]) {
      const btn = document.createElement("button");
      btn.style.backgroundImage =
        'linear-gradient(transparent,#000b),url("' +
        asset("rooms/" + k + ".webp") +
        '")';
      btn.textContent = themes[k][lang];
      btn.setAttribute("aria-pressed", String(e.theme === k));
      btn.onclick = () => {
        e.theme = k;
        root
          .querySelectorAll(".themes button")
          .forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        changed();
      };
      root.querySelector(".themes")!.append(btn);
    }
    renderLibrary(museum, hasMuseum);
    get("newWork").onclick = () => {
      draft.e.items.push(blank());
      selectWork(draft.e.items.length - 1);
      get("piece").scrollIntoView({ block: "nearest" });
    };
    if (cur) {
      get("piece").hidden = false;
      for (const [key, n] of [
        ["up", -1],
        ["down", 1],
      ] as const) {
        const b = get(key) as HTMLButtonElement;
        b.disabled = !e.items[selected + n];
        b.title = n < 0 ? t("Move earlier", "上移") : t("Move later", "下移");
        b.onclick = () => {
          e.items.splice(selected, 1);
          e.items.splice(selected + n, 0, cur);
          selectWork(selected + n);
        };
      }
      get("remove").onclick = () => {
        if (confirm(t("Remove this work?", "确认移除这件作品？"))) {
          e.items.splice(selected, 1);
          selectWork(Math.max(0, selected - 1));
        }
      };
      const fields = get("workFields");
      bilingual(fields, t("Name", "名称"), cur.title);
      const pair = document.createElement("div");
      pair.className = "duo";
      fields.append(pair);
      field(
        pair,
        t("Creator or culture", "作者或文化"),
        cur.creator,
        (s) => (cur.creator = s),
      );
      field(pair, t("Period", "年代"), cur.date, (s) => (cur.date = s));
      bilingual(fields, t("Guide", "导览"), cur.text, true);
      field(
        fields,
        t("Source · HTTPS", "来源 · HTTPS"),
        cur.source,
        (s) => (cur.source = s),
      );
      const licRow = document.createElement("div");
      licRow.className = "duo";
      fields.append(licRow);
      const licLabel = document.createElement("label");
      licLabel.textContent = t("License", "授权协议");
      const licSelect = document.createElement("select");
      licSelect.id = "licenseSelect";
      for (const [id, pairText] of Object.entries(licenses))
        licSelect.add(new Option(pairText[lang], id));
      licSelect.value = Object.hasOwn(licenses, cur.license)
        ? cur.license
        : "CC0-1.0";
      licLabel.append(licSelect);
      licRow.append(licLabel);
      const attrInput = field(
        licRow,
        t("Attribution (required for non-CC0)", "署名（非 CC0 必填）"),
        cur.attribution ?? "",
        (s) => {
          if (s.trim()) cur.attribution = s;
          else delete cur.attribution;
        },
      );
      attrInput.id = "attributionInput";
      const attrLabel = attrInput.parentElement!;
      const rightsInput = field(
        licRow,
        t(
          "Rights / license / evidence URL (required for CC BY-SA, museum terms or public domain)",
          "协议、条款或授权依据链接（CC BY-SA / 馆方条款 / 公有领域必填）",
        ),
        cur.rights ?? "",
        (s) => {
          if (s.trim()) cur.rights = s;
          else delete cur.rights;
        },
      );
      rightsInput.id = "rightsInput";
      const rightsLabel = rightsInput.parentElement!;
      const syncAttrVisibility = () => {
        attrLabel.hidden = cur.license === "CC0-1.0";
        rightsLabel.hidden = !needsRightsLink(cur.license);
      };
      syncAttrVisibility();
      licSelect.onchange = () => {
        const prev = cur.license;
        const next = licSelect.value as License;
        const artKey = cur.image ? "art/" + cur.image : "";
        const prevNeedsOriginal = prev === "MUSEUM-TERMS";
        const nextNeedsOriginal = next === "MUSEUM-TERMS";
        if (
          !prevNeedsOriginal &&
          nextNeedsOriginal &&
          !cur.model &&
          artKey &&
          draft.assets.has(artKey)
        ) {
          if (
            !confirm(
              t(
                "Switching to Museum terms will clear the previously uploaded/converted image so you can upload the unmodified original file. Continue?",
                "切换为“馆方条款”将清除此前已上传或转码的本地图片，请在切换后重新上传未经修改的原始图片文件（JPG / PNG / WebP）。是否继续？",
              ),
            )
          ) {
            licSelect.value = prev;
            return;
          }
          draft.assets.delete(artKey);
          dhashes.delete(artKey);
          cur.image = "";
          cur.license = next;
          sync();
          render();
          save();
          note(
            t(
              "Cleared the converted draft image. Upload the original file now.",
              "已清除先前的转码图片，请现在重新上传原始图片文件。",
            ),
          );
          return;
        }
        cur.license = next;
        syncAttrVisibility();
        changed();
      };
      if (cur.model) {
        const method = document.createElement("select");
        method.add(
          new Option(t("3D model / reconstruction", "三维模型或复原"), "model"),
        );
        method.add(
          new Option(t("Documented 3D scan", "有出处的扫描模型"), "scan"),
        );
        method.value = cur.method ?? "model";
        method.onchange = () => {
          cur.method = method.value as Work["method"];
          save();
        };
        const label = document.createElement("label");
        label.textContent = t("Model type", "模型类型");
        label.append(method);
        fields.append(label);
        const slider = field(
          fields,
          t("Initial rotation (°)", "初始旋转角度 (°)"),
          String(cur.yaw ?? 0),
          (v) => {
            cur.yaw = Number(v);
          },
        ) as HTMLInputElement;
        slider.type = "number";
      }
      get("detach").hidden = !cur.model;
      get("detach").onclick = () => {
        delete cur.model;
        delete cur.yaw;
        delete cur.method;
        render();
        changed();
      };
      get("format").textContent =
        (cur.model ? "3D · " + cur.model + "　" : "") +
        t(
          "PNG, JPEG or WebP up to 20 MB. Museum-terms works keep the original file unchanged; other works (including CC BY-SA and public-domain) are resized to WebP. Optional self-contained GLB (plain or Meshopt). Total new files up to 48 MB.",
          "PNG、JPEG 或 WebP 不超过 20 MB。馆方条款作品保留原文件不改动，其余作品（含 CC BY-SA 与公有领域）会缩放转为 WebP。可选内嵌纹理的 GLB（无压缩或 Meshopt），新增素材共限 48 MB。",
        );
      for (const isModel of [false, true]) {
        const file = input(isModel ? "modelFile" : "photoFile");
        file.onchange = () => {
          const chosen = file.files?.[0];
          if (!chosen) return;
          task(async () => {
            if (chosen.size > 48 * 1024 * 1024) throw Error("48 MB");
            if (!isModel && chosen.size > 20 * 1024 * 1024)
              throw Error("20 MB");
            let blob: Blob;
            let ext: string;
            if (isModel) {
              blob = chosen;
              ext = ".glb";
            } else if (
              cur.license === "MUSEUM-TERMS" ||
              chosen.type === "image/webp"
            ) {
              const sniffed = sniffImage(
                new Uint8Array(await chosen.slice(0, 12).arrayBuffer()),
              );
              const found = imageExt(chosen.type) || sniffed;
              if (!found) throw Error("image");
              blob = chosen;
              ext = "." + found;
            } else {
              blob = await toWebp(chosen);
              ext = ".webp";
            }
            let cover: Blob | undefined;
            if (isModel) {
              checkGLB(await blob.arrayBuffer());
              const { makeCover } = await import("./viewer");
              const rendered = await makeCover(blob, e.theme);
              if (!cur.image || cur.model) cover = rendered;
            }
            if (draft.e !== e) return;
            const key = isModel ? "model" : "image";
            const path = isModel ? "models/" : "art/";
            const name =
              "work-" +
              crypto.getRandomValues(new Uint32Array(2)).join("-") +
              ext;
            const assets = new Map(draft.assets);
            assets.set(path + name, blob);
            const update = { ...cur, [key]: name };
            if (isModel) {
              update.yaw = 0;
              update.method = "model";
              if (cover) {
                update.image = name.replace(".glb", ".webp");
                assets.set("art/" + update.image, cover);
              }
            }
            const used = paths(e.items.map((o) => (o === cur ? update : o)));
            for (const assetKey of assets.keys())
              if (!used.has(assetKey)) assets.delete(assetKey);
            checkSize(assets);
            if (!isModel) {
              try {
                dhashes.set("art/" + name, await imageDHash(blob));
              } catch {}
            } else if (cover && update.image) {
              try {
                dhashes.set("art/" + update.image, await imageDHash(cover));
              } catch {}
            }
            Object.assign(cur, update);
            draft.assets = assets;
            sync();
            if (!stale) {
              render();
              refresh();
            }
            save();
          });
        };
      }
    }
    get("preview").onclick = () => {
      if (!preview()) {
        note(
          t(
            "Add works with images, HTTPS sources, attribution for non-CC0 works, and a rights/evidence link for museum terms or public domain.",
            "请先添加展品，填写图片与 HTTPS 来源（非 CC0 需署名，馆方条款和公有领域需条款或授权依据链接）。",
          ),
          true,
        );
        return;
      }
      location.hash = "preview/" + selected;
    };
    get("clearDraft").onclick = () => {
      if (confirmReset()) {
        scope = "current";
        query = "";
        draft = fresh(library[0].id.split("/")[0]);
        render();
        changed();
      }
    };
    get("export").onclick = () => {
      const missing = issue();
      if (missing) {
        note(missing, true);
        return;
      }
      if (
        draft.assets.size &&
        !confirm(
          t(
            "I have verified that all new images and models are CC0, properly attributed CC BY 4.0, CC BY-SA 3.0/4.0 with attribution and license link, museum-terms material with attribution and a rights link, or verified public-domain material with an evidence link.",
            "我已确认新增的图片和模型均为 CC0、已规范署名的 CC BY 4.0、带署名与协议链接的 CC BY-SA 3.0/4.0、带署名与条款链接的馆方条款素材，或带授权依据链接的已核实公有领域素材。",
          ),
        )
      )
        return;
      task(async () => {
        await exportZip(draft, library);
        note(
          t(
            "ZIP exported. Submit it in a PR or attach it to a GitHub Issue.",
            "已导出 ZIP，可通过 GitHub PR 或附加在 Issue 中提交。",
          ),
        );
      });
    };
    input("openZip").onchange = () => {
      const file = input("openZip").files?.[0];
      if (file && confirmReset())
        task(async () => {
          const next = await importZip(file, library);
          for (const u of urls.values()) URL.revokeObjectURL(u);
          urls.clear();
          draft = next;
          sync();
          for (const [p, b] of draft.assets) {
            if (p.startsWith("art/"))
              imageDHash(b)
                .then((h) => dhashes.set(p, h))
                .catch(() => {});
          }
          if (!stale) render();
          save();
        });
    };
    refresh();
  }
  render();
  return () => {
    stale = true;
    root.replaceChildren();
  };
}
