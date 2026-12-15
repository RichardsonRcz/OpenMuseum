import "./studio.css";
import {
  asset,
  checkGLB,
  slug,
  themes,
  validLink,
  validate,
  type Exhibition,
  type Work,
  type Pair,
  type Theme,
} from "./catalog";
import {
  type Draft,
  dbRequest,
  exportZip,
  importZip,
  checkSize,
  paths,
  toWebp,
} from "./draft";

let draft: Draft;
let library: Exhibition[];
let ready: Promise<void> | undefined;
let storage = true;
let busy = false;
let version = 0;
const urls = new Map<string, string>();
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
    draft.e.items.some((a) => !a.image || !validLink(a.source))
  )
    return;
  return { e: draft.e, files: urls };
}
export function edit(root: HTMLElement, catalog: Exhibition[], lang: number) {
  const t = (a: string, b: string) => (lang ? b : a);
  const get = (id: string) => root.querySelector<HTMLElement>("#" + id)!;
  const input = (id: string) => get(id) as HTMLInputElement;
  let stale = false;
  const museums = new Map(catalog.map((x) => [x.id.split("/")[0], x.m]));
  const shared = paths(catalog.flatMap((e) => e.items));
  const saved = () =>
    storage
      ? t("Local draft", "本地草稿")
      : t(
          "Storage unavailable. Export before leaving.",
          "本机存储不可用，离开前请导出。",
        );
  function note(text: string, error = false) {
    const el = get("status");
    el.textContent = text;
    el.classList.toggle("error", error);
  }
  function save() {
    sync();
    const ticket = ++version;
    note(t("Saving…", "保存中…"));
    dbRequest((s) => s.put(draft, "current"))
      .then(() => (storage = true))
      .catch(() => (storage = false))
      .finally(() => {
        if (!stale && ticket === version) note(saved(), !storage);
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
      if ([...o.title, ...o.text, o.creator, o.date].some((v) => !v.trim()))
        return (
          prefix +
          t(
            "Complete titles, descriptions, creator and date.",
            "请补全中英文名称、导览、作者和年代。",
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
          img.src = asset("art/" + o.image, urls);
          b.prepend(img);
        }
        b.onclick = () => selectWork(i);
        return b;
      }),
    );
  }
  function render() {
    const { e, selected } = draft,
      cur = e.items[selected],
      [museum, key] = e.id.split("/");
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
 <h3>${t("Museum collection", "馆藏选件")}</h3><div id="library"></div>
 <p>${t("Choose a work to add it to your show. The first work is the cover.", "点击图片加入展览，第一件作品将作为封面。")}</p>
 </section>
 <div class="sheet">
 <section><h3>01　${t("Exhibition", "展览设置")}</h3>
 <label>${t("Museum", "博物馆")}<select id="museum"></select></label>
 <div id="details"></div>
 <div class="themes"></div>
 </section>
 <section id="piece" hidden><div class="studio-head"><h3>02　${t("Work", "编辑作品")}　${selected + 1}</h3><div class="commands"><button id="up">↑</button><button id="down">↓</button><button id="remove">${t("Remove", "移除")}</button></div></div>
 <div id="workFields"></div>
 <div class="commands"><label class="file">${t("Choose image", "选择图片")}<input id="photoFile" type="file" accept="image/jpeg,image/webp,image/png"></label><label class="file">${t("Attach GLB", "添加 GLB")}<input type="file" id="modelFile" accept=".glb"></label><button id="detach">${t("Remove model", "移除模型")}</button></div>
 <p id="format"></p></section>
 <p>${t("One local draft per browser. Export a ZIP before switching devices. It includes new assets and links to existing collection files. Only submit CC0 assets.", "每个浏览器保留一个本地草稿。换设备前请导出 ZIP。包内含新增素材，已有馆藏沿用站点文件。仅提交具有 CC0 授权的素材。")}</p>
 </div></div>`;
    note(saved(), !storage);
    const picker = get("museum") as HTMLSelectElement;
    for (const [id, m] of museums) picker.add(new Option(m.name[lang], id));
    picker.add(new Option(t("＋ New museum", "＋ 新博物馆"), ""));
    picker.value = existing() ? museum : "";
    picker.onchange = () => {
      if (!confirmReset()) {
        render();
        return;
      }
      draft = fresh(picker.value);
      render();
      changed();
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
    const add = (w: Work) => {
      e.items.push(w);
      selectWork(e.items.length - 1);
    };
    if (picker.value)
      for (const a of library.filter((a) => a.id.startsWith(museum + "/")))
        for (const o of a.items) {
          const b = document.createElement("button"),
            img = new Image();
          img.src = asset("art/" + o.image);
          img.alt = b.title = o.title[lang];
          b.append(img);
          b.onclick = () => add(structuredClone(o));
          get("library").append(b);
        }
    get("newWork").onclick = () => {
      add(blank());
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
          "PNG, JPEG or WebP up to 20 MB. Optional self-contained GLB (plain or Meshopt). Total new files up to 48 MB.",
          "PNG、JPEG 或 WebP 不超过 20 MB。可选内嵌纹理的 GLB（无压缩或 Meshopt），新增素材共限 48 MB。",
        );
      for (const isModel of [false, true]) {
        const file = input(isModel ? "modelFile" : "photoFile");
        file.onchange = () => {
          const chosen = file.files?.[0];
          if (!chosen) return;
          task(async () => {
            if (chosen.size > 48 * 1024 * 1024) throw Error("48 MB");
            const blob = isModel ? chosen : await toWebp(chosen);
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
              (isModel ? ".glb" : ".webp");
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
            for (const key of assets.keys())
              if (!used.has(key)) assets.delete(key);
            checkSize(assets);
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
            "Add works with images and HTTPS sources first.",
            "请先添加展品，并为每件作品填写图片和 HTTPS 来源。",
          ),
          true,
        );
        return;
      }
      location.hash = "preview/" + selected;
    };
    get("clearDraft").onclick = () => {
      if (confirmReset()) {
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
            "I have verified that all new images and models are CC0.",
            "我已确认新增的图片和模型均为 CC0 授权。",
          ),
        )
      )
        return;
      task(async () => {
        await exportZip(draft, library);
        note(
          t(
            "ZIP exported. Check the files before submitting.",
            "已导出 ZIP，请检查后再提交。",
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
