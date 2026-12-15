import { openHall, leaveHall, stepWork } from "./hall";
import type { Exhibition } from "./catalog";
import "./style.css";
import "./hall.css";
const $ = (id: string) => document.getElementById(id)!;
const catalog: Exhibition[] = JSON.parse(document.body.dataset.catalog!);
let lang = Number(
  (localStorage.language || navigator.language).startsWith("zh"),
);
let slide = 0,
  current = -1;
const image = (item: any) => import.meta.env.BASE_URL + "art/" + item.image;
const t = (a: string, b: string) => (lang ? b : a);
const txt = (id: string, s: string) => ($(id).textContent = s);
const link = (i: number, n = 0) => "#/" + catalog[i].id + "/" + n;
const random = () => {
  let n = Math.floor(Math.random() * catalog.length);
  const url = link(n === current ? (n + 1) % catalog.length : n);
  if (location.hash === "#random") location.replace(url);
  else location.hash = url;
};
function feature(step = 0) {
  slide = (slide + step + catalog.length) % catalog.length;
  const e = catalog[slide],
    obj = e.items[0];
  const hero = $("heroScan") as HTMLImageElement;
  $("heroLink").hidden = !obj.model;
  $("heroLink").setAttribute("href", link(slide));
  hero.src = image(obj);
  hero.alt = obj.title[lang];

  $("hero").style.backgroundImage =
    'url("' +
    (obj.model
      ? import.meta.env.BASE_URL + "rooms/" + e.theme + ".webp"
      : image(obj)) +
    '")';
  txt("featured", obj.title[lang] + "　↗");
  $("featured").setAttribute("href", link(slide));
}
function home() {
  document.documentElement.lang = t("en", "zh-CN");
  txt("studioLink", t("Create", "我要策展"));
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
    if (e.items[0].model) card.dataset.scan = "3D";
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
let version = 0;
let closeStudio: (() => void) | undefined;
async function route() {
  const stamp = ++version;
  closeStudio?.();
  closeStudio = undefined;
  const hash = location.hash;
  if (hash === "#random") {
    random();
    return;
  }
  const editor = hash === "#studio",
    preview = hash.startsWith("#preview/");
  current = catalog.findIndex((e) => hash.startsWith("#/" + e.id + "/"));
  let pos = Number(hash.split("/").pop());
  const gallery = current >= 0 || preview;
  const front = !gallery && !editor;
  if (!gallery) leaveHall();
  document.querySelector("main")!.hidden = !front;
  document.querySelector("footer")!.hidden = !front;
  $("studio").hidden = !editor;
  document.body.classList.toggle("visiting", gallery);
  document.body.classList.toggle("editing", editor);
  if (front) {
    if (hash === "#explore") $("shelf").scrollIntoView();
    else scrollTo(0, 0);
    return;
  }
  scrollTo(0, 0);
  if (editor || preview) {
    const studio = await import("./studio");
    await studio.restore(catalog);
    if (stamp !== version) return;
    if (editor) {
      closeStudio = studio.edit($("studio"), catalog, lang);
      return;
    }
    const draft = studio.preview();
    if (!draft) {
      location.replace("#studio");
      return;
    }
    openHall(draft.e, draft.e.items[pos] ? pos : 0, lang, draft.files);
    return;
  }
  const show = catalog[current];
  openHall(show, show.items[pos] ? pos : 0, lang);
}
$("lang").onclick = () => {
  lang = 1 - lang;
  localStorage.language = t("en", "zh");
  home();
  route();
};
$("random").onclick = random;
$("prev").onclick = () => feature(-1);
$("next").onclick = () => feature(1);
onhashchange = route;
onkeydown = (e) => {
  if (
    e.target instanceof HTMLSelectElement ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    location.hash === "#studio"
  )
    return;
  const hall = !$("hall").hidden;
  if (e.key === "Escape" && hall) {
    if (!$("hall").classList.contains("detail")) $("back").click();
    else $("expand").click();
  }
  if (e.key === "ArrowLeft" || e.key === "ArrowRight")
    (hall ? stepWork : feature)(e.key === "ArrowLeft" ? -1 : 1);
};
home();
route();
