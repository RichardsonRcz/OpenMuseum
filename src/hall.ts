import {
  asset,
  setThumb,
  themes,
  type Exhibition,
  type License,
  type Theme,
} from "./catalog";
type Viewer = ReturnType<typeof import("./viewer").display>;
type Mode = "flat" | "model" | "camera";
const $ = (id: string) => document.getElementById(id)!;
const hall = $("hall"),
  photo = $("photo") as HTMLImageElement,
  video = hall.querySelector("video")!,
  theme = $("theme") as HTMLSelectElement;
let show: Exhibition,
  pos: number,
  lang: number,
  files: Map<string, string> | undefined;
let stripKey = "",
  activeStripPos = -1,
  anglePos = 0,
  drawerPage = 0,
  drawerChapter = "",
  drawerQuery = "";
const PAGE_SIZE = 48;
let viewer: Viewer | undefined,
  rev = 0,
  listener: AbortController | undefined;
const t = (en: string, zh: string) => (lang ? zh : en);
const title = (id: string, s: string) => {
  $(id).title = s;
  $(id).setAttribute("aria-label", s);
};
function spin(on: boolean) {
  viewer?.rotate(on);
  $("spin").setAttribute("aria-pressed", String(on));
}
function stop() {
  rev++;
  listener?.abort();
  viewer?.close();
  viewer = undefined;
  const stream = video.srcObject as MediaStream | null;
  stream?.getTracks().forEach((x) => x.stop());
  video.srcObject = null;
  spin(false);
  $("parts").hidden = true;
}
export function leaveHall() {
  stop();
  closeDrawer();
  hall.classList.remove("detail");
  hall.hidden = true;
  files = undefined;
}
function closeDrawer() {
  const drawer = $("catalogDrawer");
  if (!drawer.hidden) {
    drawer.hidden = true;
    $("index").setAttribute("aria-expanded", "false");
  }
}
function itemChapter(text: string): string {
  const m = text.match(/^([^·｜\n]{2,26}?)\s*[·｜]/);
  return m ? m[1].trim() : "";
}
function renderDrawer() {
  const drawer = $("catalogDrawer");
  if (drawer.hidden || !show) return;
  const searchEl = $("catalogSearch") as HTMLInputElement;
  const jumpEl = $("jumpNumber") as HTMLInputElement;
  $("catalogDrawerTitle").textContent =
    (show.title[lang] || show.title[1 - lang]) +
    " · " +
    t(`${show.items.length} works`, `共 ${show.items.length} 件`);
  searchEl.placeholder = t(
    "Search title, creator, date, or chapter…",
    "搜索展品名称、年代、文化或导览关键词…",
  );
  jumpEl.max = String(show.items.length);
  jumpEl.placeholder = t(
    "#1–" + show.items.length,
    "序号 1–" + show.items.length,
  );
  $("jumpGo").textContent = t("Go", "跳转");
  $("catalogPrev").textContent = t("← Prev", "← 上一页");
  $("catalogNext").textContent = t("Next →", "下一页 →");

  // Extract chapter pills when meaningful recurring chapters exist (>= 2 chapters with >= 2 items)
  const counts = new Map<string, number>();
  for (const w of show.items) {
    const ch = itemChapter(w.text[lang] || w.text[1 - lang]);
    if (ch) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }
  const chapters = [...counts.entries()]
    .filter(([, n]) => n >= 2)
    .map(([k]) => k);
  const pillsBox = $("chapterPills");
  if (chapters.length >= 2) {
    pillsBox.hidden = false;
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.textContent = t("All", "全部");
    allBtn.setAttribute("aria-pressed", String(!drawerChapter));
    allBtn.onclick = () => {
      drawerChapter = "";
      drawerPage = 0;
      renderDrawer();
    };
    const btns = [allBtn];
    for (const ch of chapters) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = `${ch} (${counts.get(ch)})`;
      b.setAttribute("aria-pressed", String(drawerChapter === ch));
      b.onclick = () => {
        drawerChapter = ch;
        drawerPage = 0;
        renderDrawer();
      };
      btns.push(b);
    }
    pillsBox.replaceChildren(...btns);
  } else {
    pillsBox.hidden = true;
    pillsBox.replaceChildren();
    drawerChapter = "";
  }

  const q = drawerQuery.trim().toLowerCase();
  const matched: { item: (typeof show.items)[number]; idx: number }[] = [];
  show.items.forEach((item, idx) => {
    const ch = itemChapter(item.text[lang] || item.text[1 - lang]);
    if (drawerChapter && ch !== drawerChapter) return;
    if (q) {
      const hay =
        `${idx + 1} ${item.title[0]} ${item.title[1]} ${item.creator} ${item.date} ${item.text[lang] || ""}`.toLowerCase();
      if (!hay.includes(q)) return;
    }
    matched.push({ item, idx });
  });

  const totalPages = Math.max(1, Math.ceil(matched.length / PAGE_SIZE));
  if (drawerPage >= totalPages) drawerPage = totalPages - 1;
  const start = drawerPage * PAGE_SIZE;
  const slice = matched.slice(start, start + PAGE_SIZE);
  $("catalogSummary").textContent = t(
    `Showing ${matched.length ? start + 1 : 0}–${start + slice.length} of ${matched.length} matching works`,
    `显示第 ${matched.length ? start + 1 : 0}–${start + slice.length} 件（共匹配 ${matched.length} 件）`,
  );

  const href = (n: number) =>
    files ? "#preview/" + n : "#/" + show.id + "/" + n;
  const cards = slice.map(({ item, idx }) => {
    const a = document.createElement("a");
    a.className = "catalog-card";
    a.href = href(idx);
    a.setAttribute("aria-current", String(idx === pos));
    const pic = new Image();
    pic.alt = item.title[lang] || item.title[1 - lang];
    setThumb(pic, item.image, files);
    const num = document.createElement("small");
    num.textContent =
      "#" + String(idx + 1).padStart(show.items.length >= 1000 ? 4 : 2, "0");
    const ttl = document.createElement("span");
    ttl.textContent = item.title[lang] || item.title[1 - lang];
    a.append(pic, num, ttl);
    a.onclick = () => closeDrawer();
    return a;
  });
  $("catalogGrid").replaceChildren(...cards);

  const pager = $("catalogPager");
  pager.hidden = totalPages <= 1;
  $("catalogPageInfo").textContent = `${drawerPage + 1} / ${totalPages}`;
  ($("catalogPrev") as HTMLButtonElement).disabled = drawerPage === 0;
  ($("catalogNext") as HTMLButtonElement).disabled =
    drawerPage >= totalPages - 1;
}
function openDrawer() {
  if (!show) return;
  drawerChapter = "";
  drawerQuery = "";
  ($("catalogSearch") as HTMLInputElement).value = "";
  ($("jumpNumber") as HTMLInputElement).value = "";
  drawerPage = Math.floor(pos / PAGE_SIZE);
  $("catalogDrawer").hidden = false;
  $("index").setAttribute("aria-expanded", "true");
  renderDrawer();
  $("catalogSearch").focus();
}
function usePart(which: "both" | "body" | "lid") {
  viewer?.part(which);
  spin(false);
  for (const b of hall.querySelectorAll<HTMLElement>("[data-part]"))
    b.setAttribute("aria-pressed", String(b.dataset.part === which));
}
async function view(kind: Mode) {
  stop();
  const run = rev,
    work = show.items[pos];
  const scan = !!work.model;
  hall.dataset.mode = kind;
  hall.dataset.scan = String(scan);
  photo.hidden = false;
  for (const b of hall.querySelectorAll("#tools button"))
    b.setAttribute("aria-pressed", String(b.id === kind));
  $("hint").textContent =
    kind === "flat"
      ? scan
        ? t("Preview image", "预览图")
        : t("Collection image", "馆藏图片")
      : t("Loading…", "载入中…");
  if (kind === "flat") return;
  try {
    if (kind === "camera") {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      if (run !== rev) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      video.srcObject = stream;
      stream.getVideoTracks()[0].onended = () => {
        if (run === rev) view("flat");
      };
      await video.play();
    }
    const { display } = await import("./viewer");
    if (run !== rev) return;
    const url = work.model ? asset("models/" + work.model, files) : photo.src;
    viewer = display($("mount"), {
      url,
      scan,
      yaw: work.yaw ?? 0,
      theme: theme.value as Theme,
    });
    const parts = await viewer.ready;
    if (run !== rev) return;
    photo.hidden = true;
    listener = new AbortController();
    $("mount").addEventListener("pointerdown", () => spin(false), {
      signal: listener.signal,
    });
    if (parts) {
      $("parts").hidden = false;
      usePart("both");
    }
    $("hint").textContent =
      (kind === "camera"
        ? t("Camera overlay", "相机叠加")
        : scan
          ? work.method === "scan"
            ? t("3D scan", "三维扫描")
            : t("3D model", "三维模型")
          : t("Framed print", "装框图片")) +
      t(
        " · Drag to rotate · Zoom with scroll or pinch",
        " · 拖动旋转 · 滚轮或双指缩放",
      );
  } catch {
    if (run !== rev) return;
    view("flat");
    $("hint").textContent =
      kind === "camera"
        ? t(
            "Camera unavailable. Check permissions and HTTPS.",
            "相机不可用，请检查权限和 HTTPS。",
          )
        : t("3D unavailable. Showing preview.", "三维加载失败，已显示预览图。");
  }
}
function setTheme() {
  hall.dataset.theme = theme.value;
  hall.style.backgroundImage =
    'url("' + asset("rooms/" + theme.value + ".webp") + '")';
}
function showProvenance(
  src: string,
  lic: License,
  attr?: string,
  rights?: string,
) {
  $("source").setAttribute("href", src);
  const badge =
    lic === "CC0-1.0"
      ? "CC0"
      : lic === "CC-BY-4.0"
        ? "CC BY 4.0"
        : lic === "CC-BY-SA-4.0"
          ? "CC BY-SA 4.0"
          : lic === "CC-BY-SA-3.0"
            ? "CC BY-SA 3.0"
            : lic === "MUSEUM-TERMS"
              ? t("Museum terms", "馆方条款")
              : t("Public domain", "公有领域");
  $("source").textContent =
    t("Collection record", "馆藏档案") + "　·　" + badge + " ↗";
  const credit = $("credit");
  const a = attr?.trim();
  const r = rights?.trim();
  credit.hidden = !a && !r;
  credit.replaceChildren();
  if (a) credit.append(t("Attribution · ", "署名 · ") + a);
  if (r) {
    if (a) credit.append("　·　");
    const link = document.createElement("a");
    link.href = r;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = t("Rights terms ↗", "许可条款 ↗");
    credit.append(link);
  }
}
function applyAngle(n: number) {
  const work = show.items[pos];
  const views = work.views;
  anglePos = views?.length ? Math.max(0, Math.min(n, views.length - 1)) : 0;
  const v = views?.[anglePos];
  const img = v?.image ?? work.image;
  photo.src = asset("art/" + img, files);
  photo.alt =
    work.title[lang] + (v ? " · " + (v.label[lang] || v.label[1 - lang]) : "");
  showProvenance(
    v?.source ?? work.source,
    v?.license ?? work.license,
    v?.attribution ?? work.attribution,
    v?.rights ?? work.rights,
  );
  for (const b of $("angles").querySelectorAll<HTMLElement>("button"))
    b.setAttribute(
      "aria-pressed",
      String(Number(b.dataset.angle) === anglePos),
    );
  if (!work.model && hall.dataset.mode && hall.dataset.mode !== "flat")
    view(hall.dataset.mode as Mode);
}
export function openHall(
  e: Exhibition,
  i: number,
  l: number,
  previewFiles?: Map<string, string>,
) {
  const keep = !hall.hidden && show === e;
  const last = theme.value;
  if (!keep) hall.classList.remove("detail");
  show = e;
  pos = i;
  lang = l;
  files = previewFiles;
  hall.hidden = false;
  const work = e.items[i];
  const href = (n: number) =>
    previewFiles ? "#preview/" + n : "#/" + e.id + "/" + n;
  $("back").textContent = previewFiles
    ? t("← Return to studio", "← 返回策展台")
    : t("← All exhibitions", "← 全部展览");
  $("back").onclick = () =>
    (location.hash = previewFiles ? "studio" : "explore");
  theme.replaceChildren(
    ...Object.entries(themes).map(
      ([id, label]) => new Option(t("Room · ", "展厅 · ") + label[l], id),
    ),
  );
  theme.value = keep ? last : e.theme;
  title("theme", t("Room theme · imagined setting", "切换展厅 · 想象场景"));
  setTheme();
  $("show").textContent = e.title[l] + "　/　" + e.m.name[l];
  $("work").textContent = work.title[l];
  $("meta").textContent =
    work.creator +
    "　·　" +
    work.date +
    (work.review === "pending" ? "　·　" + t("Pending review", "待处理") : "");
  hall.querySelector("aside p")!.textContent = work.text[l];
  const anglesBox = $("angles");
  if (work.views && work.views.length > 1) {
    anglesBox.hidden = false;
    anglesBox.replaceChildren(
      ...work.views.map((v, n) => {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.angle = String(n);
        b.textContent = v.label[l] || v.label[1 - l];
        b.onclick = () => applyAngle(n);
        return b;
      }),
    );
  } else {
    anglesBox.hidden = true;
    anglesBox.replaceChildren();
  }
  applyAngle(0);
  $("flat").textContent = work.model ? t("Still", "静帧") : t("Photo", "原图");
  title("spin", t("Auto rotate", "自动旋转"));
  title("reset", t("Reset view", "重置视角"));
  title("expand", t("Toggle close-up", "切换近观模式"));
  title("camera", t("Local camera overlay", "本机相机叠加"));
  title(
    "model",
    work.model
      ? t("3D model", "三维模型")
      : t("Framed reproduction", "装框展示"),
  );
  hall
    .querySelectorAll<HTMLButtonElement>("[data-part]")
    .forEach(
      (b, k) =>
        (b.textContent = [
          t("Together", "完整"),
          t("Body", "器身"),
          t("Lid", "器盖"),
        ][k]),
    );
  const nextStripKey = `${e.id}|${l}|${previewFiles ? "p" : "c"}|${e.items.length}`;
  const strip = $("strip");
  if (
    !keep ||
    stripKey !== nextStripKey ||
    strip.children.length !== e.items.length
  ) {
    strip.replaceChildren(
      ...e.items.map((o, n) => {
        const b = document.createElement("a"),
          pic = new Image();
        b.href = href(n);
        b.title = pic.alt = o.title[l];
        b.setAttribute("aria-current", String(n === i));
        setThumb(pic, o.image, files);
        b.append(pic);
        return b;
      }),
    );
    stripKey = nextStripKey;
  } else {
    if (activeStripPos >= 0 && activeStripPos < strip.children.length)
      strip.children[activeStripPos].setAttribute("aria-current", "false");
    strip.children[i]?.setAttribute("aria-current", "true");
  }
  activeStripPos = i;
  strip.scrollLeft =
    (strip.children[i] as HTMLElement).offsetLeft - strip.clientWidth / 2 + 28;
  const idxBtn = $("index");
  idxBtn.textContent =
    String(i + 1).padStart(e.items.length >= 1000 ? 4 : 2, "0") +
    " / " +
    String(e.items.length).padStart(e.items.length >= 1000 ? 4 : 2, "0") +
    " ▾";
  title(
    "index",
    t("Browse exhibition catalog & jump", "打开展品目录筛选与跳号"),
  );
  $("stepper").hidden = e.items.length === 1;
  $("spin").hidden = !work.model;
  view("model");
}
export function stepWork(n: number) {
  const target = (pos + show.items.length + n) % show.items.length;
  location.hash = files ? "preview/" + target : "/" + show.id + "/" + target;
}
theme.onchange = () => {
  setTheme();
  if (hall.dataset.mode === "model") view("model");
};
for (const id of ["flat", "model", "camera"] as const)
  $(id).onclick = () => view(id);
$("left").onclick = () => stepWork(-1);
$("right").onclick = () => stepWork(1);
$("spin").onclick = () =>
  spin($("spin").getAttribute("aria-pressed") !== "true");
$("reset").onclick = () => {
  viewer?.reset();
  spin(false);
};
$("expand").onclick = () => {
  hall.classList.toggle("detail");
  spin(false);
};
hall
  .querySelectorAll<HTMLButtonElement>("[data-part]")
  .forEach(
    (b) =>
      (b.onclick = () => usePart(b.dataset.part as "both" | "lid" | "body")),
  );
document.addEventListener("visibilitychange", () => {
  if (document.hidden && !hall.hidden) {
    spin(false);
    if (hall.dataset.mode === "camera") view("flat");
  }
});
$("index").onclick = () =>
  $("catalogDrawer").hidden ? openDrawer() : closeDrawer();
$("closeCatalog").onclick = closeDrawer;
$("catalogDrawer").onclick = (ev) => {
  if (ev.target === $("catalogDrawer")) closeDrawer();
};
$("catalogSearch").oninput = () => {
  drawerQuery = ($("catalogSearch") as HTMLInputElement).value;
  drawerPage = 0;
  renderDrawer();
};
$("catalogPrev").onclick = () => {
  if (drawerPage > 0) {
    drawerPage--;
    renderDrawer();
  }
};
$("catalogNext").onclick = () => {
  drawerPage++;
  renderDrawer();
};
$("jumpForm").onsubmit = (ev) => {
  ev.preventDefault();
  if (!show) return;
  const raw = Number(($("jumpNumber") as HTMLInputElement).value);
  if (!Number.isFinite(raw)) return;
  const target = Math.max(
    0,
    Math.min(show.items.length - 1, Math.round(raw) - 1),
  );
  closeDrawer();
  location.hash = files ? "preview/" + target : "/" + show.id + "/" + target;
};
document.addEventListener("keydown", (ev) => {
  if (ev.key === "Escape" && !$("catalogDrawer").hidden) closeDrawer();
});
window.addEventListener("pagehide", () => {
  if (!hall.hidden) view("flat");
});
