import {
  asset,
  setThumb,
  themes,
  type Exhibition,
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
  hall.classList.remove("detail");
  hall.hidden = true;
  files = undefined;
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
  $("meta").textContent = work.creator + "　·　" + work.date;
  hall.querySelector("aside p")!.textContent = work.text[l];
  $("source").setAttribute("href", work.source);
  const badge =
    work.license === "CC0-1.0"
      ? "CC0"
      : work.license === "CC-BY-4.0"
        ? "CC BY 4.0"
        : work.license === "MUSEUM-TERMS"
          ? t("Museum terms", "馆方条款")
          : t("Public domain", "公有领域");
  $("source").textContent =
    t("Collection record", "馆藏档案") + "　·　" + badge + " ↗";
  const credit = $("credit");
  const attr = work.attribution?.trim();
  const rights = work.rights?.trim();
  credit.hidden = !attr && !rights;
  credit.replaceChildren();
  if (attr) credit.append(t("Attribution · ", "署名 · ") + attr);
  if (rights) {
    if (attr) credit.append("　·　");
    const link = document.createElement("a");
    link.href = rights;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = t("Rights terms ↗", "许可条款 ↗");
    credit.append(link);
  }
  $("flat").textContent = work.model ? t("Still", "静帧") : t("Photo", "原图");
  $("index").textContent =
    String(i + 1).padStart(2, "0") +
    "　/　" +
    String(e.items.length).padStart(2, "0");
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
  const strip = $("strip");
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
  strip.scrollLeft =
    (strip.children[i] as HTMLElement).offsetLeft - strip.clientWidth / 2 + 28;
  photo.src = asset("art/" + work.image, files);
  photo.alt = work.title[l];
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
window.addEventListener("pagehide", () => {
  if (!hall.hidden) view("flat");
});
