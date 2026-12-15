import "./style.css";
const $ = (id: string) => document.getElementById(id)!;
const catalog = JSON.parse(document.body.dataset.catalog!);
let lang = Number(
  (localStorage.language || navigator.language).startsWith("zh"),
);
let slide = 0,
  current = -1,
  pos = 0,
  rev = 0;
let stop = () => {};
const image = (item: any) => import.meta.env.BASE_URL + "art/" + item.image;
const t = (a: string, b: string) => (lang ? b : a);
const txt = (id: string, s: string) => ($(id).textContent = s);
const link = (i: number, n = 0) => "#/" + catalog[i].id + "/" + n;
const random = () => {
  let n = Math.floor(Math.random() * catalog.length);
  location.hash = link(n === current ? (n + 1) % catalog.length : n);
};
function feature(step = 0) {
  slide = (slide + step + catalog.length) % catalog.length;
  const obj = catalog[slide].items[0];
  $("hero").style.backgroundImage = 'url("' + image(obj) + '")';
  txt("featured", obj.title[lang] + "　↗");
  $("featured").setAttribute("href", link(slide));
}
function home() {
  document.documentElement.lang = t("en", "zh-CN");
  txt("explore", t("Exhibitions", "全部展览"));
  txt("git", t("Contribute ↗", "参与共建 ↗"));
  txt("lang", t("中文", "EN"));
  txt("label", t("Independent digital galleries", "全球博物馆 · 数字漫游"));
  document.querySelector("h1")!.textContent = t(
    "A museum that\nnever closes.",
    "一座永不闭馆的\n博物馆。",
  );
  document.querySelector("#random span")!.textContent = t(
    "Surprise me",
    "随机看展",
  );
  document.querySelector("h2")!.textContent = t(
    "Explore exhibitions",
    "探索展览",
  );
  txt(
    "count",
    catalog.length +
      t(" exhibitions · ", " 场展览 · ") +
      catalog.reduce((n, e) => n + e.items.length, 0) +
      t(" works", " 件作品"),
  );
  $("grid").replaceChildren();
  catalog.forEach((e, i) => {
    let card = document.createElement("a");
    card.href = link(i);
    card.className = "card";
    card.innerHTML = '<div><img alt=""></div><small></small><h3></h3>';
    card.querySelector("img")!.src = image(e.items[0]);
    card.querySelector("small")!.textContent =
      e.m.name[lang] + " · " + e.m.city[lang];
    card.querySelector("h3")!.textContent = e.title[lang];
    $("grid").append(card);
  });
  feature();
  document.querySelector("footer")!.textContent = t(
    "OpenMuseum · Community exhibitions using public-domain images. Independent of the museums represented.",
    "OpenMuseum · 以公共领域图片独立策展，非馆方官方展览。",
  );
  for (const id of ["prev", "next", "left", "right"])
    $(id).setAttribute(
      "aria-label",
      ["prev", "left"].includes(id)
        ? t("Previous", "上一件")
        : t("Next", "下一件"),
    );
}
async function view(kind: string) {
  const key = ++rev;
  stop();
  stop = () => {};
  const vid = document.querySelector("video")!,
    photo = $("photo")!,
    mount = $("mount")!;
  vid.srcObject = null;
  mount.replaceChildren();
  photo.hidden = false;
  for (const b of document.querySelectorAll("#tools button"))
    b.classList.toggle("on", b.id === kind);
  txt(
    "hint",
    kind === "flat"
      ? t(
          "Choose 3D for a framed print. AR uses your camera locally.",
          "选择 3D 旋转装框图片，AR 仅在本机使用摄像头。",
        )
      : t("Loading…", "载入中…"),
  );
  if (kind === "flat") return;
  try {
    if (kind === "camera") {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      const close = () => stream.getTracks().forEach((t) => t.stop());
      if (key !== rev) {
        close();
        return;
      }
      stop = close;
      vid.srcObject = stream;
      await vid.play();
    }
    const { display } = await import("./viewer");
    if (key !== rev) return;
    const done = display(mount, photo.src);
    const old = stop;
    stop = () => {
      old();
      done();
    };
    photo.hidden = true;
    txt(
      "hint",
      t(
        "Drag to turn the frame. Pinch or scroll to zoom. This is a framed reproduction.",
        "拖动旋转画框，双指或滚轮缩放。展示的是装框复制图。",
      ),
    );
  } catch {
    if (key !== rev) return;
    view("flat");
    txt(
      "hint",
      t(
        "Camera or WebGL unavailable. Showing image.",
        "相机或 WebGL 不可用，已切回图片。",
      ),
    );
  }
}
function route() {
  const hash = location.hash;
  if (hash === "#random") {
    random();
    return;
  }
  current = catalog.findIndex((e) => hash.startsWith("#/" + e.id + "/"));
  document.querySelector("main")!.hidden = current >= 0;
  document.querySelector("article")!.hidden = current < 0;
  view("flat");
  if (current < 0) {
    if (hash === "#explore") $("shelf").scrollIntoView();
    else scrollTo(0, 0);
    return;
  }
  const e = catalog[current];
  pos = Number(hash.split("/").pop());
  if (!Number.isInteger(pos) || !e.items[pos]) pos = 0;
  const o = e.items[pos];
  txt("back", t("← All exhibitions", "← 全部展览"));
  txt("flat", t("Photo", "图片"));
  txt("work", o.title[lang]);
  txt("show", e.title[lang] + " · " + e.m.name[lang]);
  txt("meta", o.creator + " · " + o.date);
  document.querySelector("aside p")!.textContent = o.text[lang];
  Object.assign($("photo"), { src: image(o), alt: o.title[lang] });
  $("source").setAttribute("href", o.source);
  txt("source", t("Collection record", "馆藏档案") + " · CC0 ↗");
  txt("index", pos + 1 + " / " + e.items.length);
  scrollTo(0, 0);
}
function step(n: number) {
  if (current < 0) return feature(n);
  const total = catalog[current].items.length;
  location.hash = link(current, (pos + total + n) % total);
}
$("lang").onclick = () => {
  lang = 1 - lang;
  localStorage.language = t("en", "zh");
  home();
  route();
};
$("random").onclick = random;
$("back").onclick = () => (location.hash = "explore");
$("left").onclick = $("prev").onclick = () => step(-1);
$("right").onclick = $("next").onclick = () => step(1);
for (let id of ["flat", "model", "camera"]) $(id).onclick = () => view(id);
onhashchange = route;
onkeydown = (e) => {
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
  if (e.key === "Escape") location.hash = "explore";
};
addEventListener("pagehide", () => view("flat"));
document.onvisibilitychange = () => {
  if (document.hidden && $("camera").classList.contains("on")) view("flat");
};
home();
route();
