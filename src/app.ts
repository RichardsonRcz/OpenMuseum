import { openHall, leaveHall, stepWork } from "./hall";
import {
  setThumb,
  themes,
  type Exhibition,
  type ExhibitionSummary,
} from "./catalog";
import "./style.css";
import "./hall.css";
const $ = (id: string) => document.getElementById(id)!;
const catalog: ExhibitionSummary[] = JSON.parse(document.body.dataset.catalog!);
const shows = new Map<string, Exhibition>();
let libraryPromise: Promise<Exhibition[]> | undefined;
let lang = Number(
  (localStorage.language || navigator.language).startsWith("zh"),
);
let slide = 0,
  current = -1;
const image = (item: Pick<ExhibitionSummary["cover"], "image">) =>
  import.meta.env.BASE_URL + "art/" + item.image;
async function loadExhibition(id: string) {
  const hit = shows.get(id);
  if (hit) return hit;
  const r = await fetch(import.meta.env.BASE_URL + "catalog/" + id + ".json");
  if (!r.ok) throw Error(String(r.status));
  const show = (await r.json()) as Exhibition;
  shows.set(id, show);
  return show;
}
function loadLibrary() {
  return (libraryPromise ??= fetch(
    import.meta.env.BASE_URL + "catalog/all.json",
  )
    .then((r) => {
      if (!r.ok) throw Error(String(r.status));
      return r.json() as Promise<Exhibition[]>;
    })
    .then((all) => {
      for (const e of all) shows.set(e.id, e);
      return all;
    })
    .catch((err) => {
      libraryPromise = undefined;
      throw err;
    }));
}
const t = (a: string, b: string) => (lang ? b : a);
const txt = (id: string, s: string) => ($(id).textContent = s);
const link = (i: number, n = 0) => "#/" + catalog[i].id + "/" + n;

type BrowseView = "exhibitions" | "trails" | "museums";
interface MuseumShow {
  index: number;
  id: string;
  title: [string, string];
  theme: keyof typeof themes;
  count: number;
}
interface MuseumGroup {
  id: string;
  name: [string, string];
  city: [string, string];
  count: number;
  works: number;
  cover: string;
  shows: MuseumShow[];
  themes: Set<string>;
}
const browse = {
  view: "exhibitions" as BrowseView,
  query: "",
  museum: "",
  theme: "",
};
const museumGroups: MuseumGroup[] = (() => {
  const map = new Map<string, MuseumGroup>();
  catalog.forEach((e, index) => {
    const id = e.id.split("/")[0];
    let group = map.get(id);
    if (!group) {
      group = {
        id,
        name: e.m.name,
        city: e.m.city,
        count: 0,
        works: 0,
        cover: e.cover.image,
        shows: [],
        themes: new Set(),
      };
      map.set(id, group);
    }
    group.count++;
    group.works += e.count;
    group.shows.push({
      index,
      id: e.id,
      title: e.title,
      theme: e.theme,
      count: e.count,
    });
    group.themes.add(e.theme);
  });
  return [...map.values()];
})();
const locale = () => (lang ? "zh-CN" : "en");
const sortedGroups = (groups: MuseumGroup[] = museumGroups) =>
  [...groups].sort(
    (a, b) =>
      a.name[lang].localeCompare(b.name[lang], locale()) ||
      a.city[lang].localeCompare(b.city[lang], locale()),
  );
const filteredExhibitions = () => {
  const q = browse.query.trim().toLowerCase();
  return catalog
    .map((e, i) => ({ e, i }))
    .filter(({ e }) => {
      if (browse.view === "trails" && !e.id.startsWith("openmuseum-trails/"))
        return false;
      if (browse.museum && e.id.split("/")[0] !== browse.museum) return false;
      if (browse.theme && e.theme !== browse.theme) return false;
      if (!q) return true;
      return [
        e.m.name[0],
        e.m.name[1],
        e.m.city[0],
        e.m.city[1],
        e.title[0],
        e.title[1],
        themes[e.theme][0],
        themes[e.theme][1],
      ]
        .join("\n")
        .toLowerCase()
        .includes(q);
    });
};
const filteredMuseums = () => {
  const q = browse.query.trim().toLowerCase();
  return museumGroups.filter((g) => {
    if (browse.museum && g.id !== browse.museum) return false;
    if (browse.theme && !g.themes.has(browse.theme)) return false;
    if (!q) return true;
    return [
      g.name[0],
      g.name[1],
      g.city[0],
      g.city[1],
      ...g.shows.flatMap((s) => [s.title[0], s.title[1]]),
    ]
      .join("\n")
      .toLowerCase()
      .includes(q);
  });
};
const makeExhibitionCard = (e: ExhibitionSummary, i: number) => {
  const card = document.createElement("a");
  card.href = link(i);
  card.className = "card";
  if (e.cover.model) card.dataset.scan = "3D";
  card.innerHTML = '<div><img alt=""></div><small></small><h3></h3>';
  if (e.id.startsWith("openmuseum-trails/"))
    card.querySelector("div")!.dataset.trail = t("Trail", "跨馆路线");
  setThumb(card.querySelector("img")!, e.cover.image);
  card.querySelector("small")!.textContent =
    e.m.name[lang] + " · " + e.m.city[lang];
  card.querySelector("h3")!.textContent = e.title[lang];
  return card;
};
const renderExhibitionGrid = (
  entries: { e: ExhibitionSummary; i: number }[],
) => {
  const grid = $("grid");
  grid.replaceChildren();
  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = t(
      "No exhibitions match your search or filters.",
      "没有匹配当前搜索或筛选条件的展览。",
    );
    grid.append(empty);
    return;
  }
  for (const { e, i } of entries) grid.append(makeExhibitionCard(e, i));
};
const renderMuseumDirectory = (groups: MuseumGroup[]) => {
  const grid = $("museumGrid");
  grid.replaceChildren();
  if (!groups.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = t(
      "No museums match your search or filters.",
      "没有匹配当前搜索或筛选条件的博物馆。",
    );
    grid.append(empty);
    return;
  }
  for (const g of groups) {
    const card = document.createElement("article");
    card.className = "museum-card";
    const cover = document.createElement("div");
    cover.className = "museum-cover";
    const img = document.createElement("img");
    img.alt = "";
    setThumb(img, g.cover);
    cover.append(img);
    const body = document.createElement("div");
    body.className = "museum-body";
    const city = document.createElement("small");
    city.textContent = g.city[lang];
    const title = document.createElement("h3");
    title.textContent = g.name[lang];
    const meta = document.createElement("p");
    meta.className = "museum-meta";
    meta.textContent =
      g.count +
      t(" exhibitions · ", " 场展览 · ") +
      g.works +
      t(" works", " 件作品");
    const shows = document.createElement("ul");
    shows.className = "museum-shows";
    for (const show of g.shows) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = link(show.index);
      a.textContent = show.title[lang];
      li.append(a);
      shows.append(li);
    }
    const actions = document.createElement("div");
    actions.className = "museum-actions";
    const filterButton = document.createElement("button");
    filterButton.type = "button";
    filterButton.className = "museum-filter-btn";
    filterButton.textContent = t("View this museum", "只看该馆展览");
    filterButton.onclick = () => {
      browse.museum = g.id;
      browse.view = "exhibitions";
      syncBrowseControls();
      renderBrowse();
      $("shelf").scrollIntoView({ behavior: "smooth", block: "start" });
    };
    actions.append(filterButton);
    body.append(city, title, meta, shows, actions);
    card.append(cover, body);
    grid.append(card);
  }
};
const syncBrowseControls = () => {
  const search = $("searchInput") as HTMLInputElement;
  const museum = $("museumFilter") as HTMLSelectElement;
  const theme = $("themeFilter") as HTMLSelectElement;
  const placeholder = t(
    "Search exhibitions, museums, cities…",
    "搜索展览、博物馆、城市…",
  );
  search.placeholder = placeholder;
  search.setAttribute("aria-label", placeholder);
  txt("searchLabel", placeholder);
  txt("museumFilterLabel", t("Museum", "博物馆"));
  txt("themeFilterLabel", t("Space theme", "空间主题"));
  txt("clearFilters", t("Clear", "清空"));
  txt("tabExhibitions", t("Exhibitions", "展览"));
  txt("tabTrails", t("Cross-museum trails", "跨馆主题路线"));
  txt("tabMuseums", t("Museum directory", "博物馆目录"));
  search.value = browse.query;

  const previousMuseum = browse.museum;
  museum.replaceChildren();
  const allMuseums = document.createElement("option");
  allMuseums.value = "";
  allMuseums.textContent = t("All museums", "全部博物馆");
  museum.append(allMuseums);
  for (const g of sortedGroups()) {
    const option = document.createElement("option");
    option.value = g.id;
    option.textContent = g.name[lang] + " · " + g.city[lang];
    museum.append(option);
  }
  if (previousMuseum && !museumGroups.some((g) => g.id === previousMuseum)) {
    browse.museum = "";
  }
  museum.value = browse.museum;

  const previousTheme = browse.theme;
  theme.replaceChildren();
  const allThemes = document.createElement("option");
  allThemes.value = "";
  allThemes.textContent = t("All space themes", "全部空间主题");
  theme.append(allThemes);
  for (const [key, label] of Object.entries(themes)) {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = label[lang];
    theme.append(option);
  }
  if (previousTheme && !Object.hasOwn(themes, previousTheme)) browse.theme = "";
  theme.value = browse.theme;

  for (const [id, view] of [
    ["tabExhibitions", "exhibitions"],
    ["tabTrails", "trails"],
    ["tabMuseums", "museums"],
  ] as const) {
    const button = $(id);
    const active = browse.view === view;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  }
};
const renderBrowse = () => {
  const exhibitions = filteredExhibitions();
  const museums = sortedGroups(filteredMuseums());
  const exhibitionsView = browse.view !== "museums";
  $("grid").hidden = !exhibitionsView;
  $("museumGrid").hidden = exhibitionsView;
  if (exhibitionsView) {
    renderExhibitionGrid(exhibitions);
    const works = exhibitions.reduce((n, { e }) => n + e.count, 0);
    txt(
      "count",
      exhibitions.length +
        t(" exhibitions · ", " 场展览 · ") +
        works +
        t(" works", " 件作品"),
    );
  } else {
    renderMuseumDirectory(museums);
    const shows = museums.reduce((n, g) => n + g.count, 0);
    const works = museums.reduce((n, g) => n + g.works, 0);
    txt(
      "count",
      museums.length +
        t(" museums · ", " 家博物馆 · ") +
        shows +
        t(" exhibitions · ", " 场展览 · ") +
        works +
        t(" works", " 件作品"),
    );
  }
  const active = Boolean(browse.query.trim() || browse.museum || browse.theme);
  const summary = $("filterSummary");
  summary.hidden = !active;
  summary.textContent = "";
  if (active) {
    const parts: string[] = [];
    if (browse.query.trim())
      parts.push(t("Search", "搜索") + ": “" + browse.query.trim() + "”");
    if (browse.museum) {
      const g = museumGroups.find((item) => item.id === browse.museum);
      parts.push(
        t("Museum", "博物馆") + ": " + (g ? g.name[lang] : browse.museum),
      );
    }
    if (browse.theme)
      parts.push(
        t("Space theme", "空间主题") +
          ": " +
          themes[browse.theme as keyof typeof themes][lang],
      );
    summary.textContent = parts.join("　·　");
  }
};
const bindBrowseControls = () => {
  const search = $("searchInput") as HTMLInputElement;
  search.oninput = () => {
    browse.query = search.value;
    renderBrowse();
  };
  const museum = $("museumFilter") as HTMLSelectElement;
  museum.onchange = () => {
    browse.museum = museum.value;
    renderBrowse();
  };
  const theme = $("themeFilter") as HTMLSelectElement;
  theme.onchange = () => {
    browse.theme = theme.value;
    renderBrowse();
  };
  $("clearFilters").onclick = () => {
    browse.query = "";
    browse.museum = "";
    browse.theme = "";
    syncBrowseControls();
    renderBrowse();
  };
  $("tabExhibitions").onclick = () => {
    browse.view = "exhibitions";
    syncBrowseControls();
    renderBrowse();
  };
  $("tabTrails").onclick = () => {
    browse.view = "trails";
    browse.museum = "";
    syncBrowseControls();
    renderBrowse();
  };
  $("tabMuseums").onclick = () => {
    browse.view = "museums";
    syncBrowseControls();
    renderBrowse();
  };
};
const random = () => {
  let n = Math.floor(Math.random() * catalog.length);
  const url = link(n === current ? (n + 1) % catalog.length : n);
  if (location.hash === "#random") location.replace(url);
  else location.hash = url;
};
function feature(step = 0) {
  slide = (slide + step + catalog.length) % catalog.length;
  const e = catalog[slide],
    obj = e.cover;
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
  bindBrowseControls();
  syncBrowseControls();
  renderBrowse();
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
    const [studio, fullCatalog] = await Promise.all([
      import("./studio"),
      loadLibrary(),
    ]);
    await studio.restore(fullCatalog);
    if (stamp !== version) return;
    if (editor) {
      closeStudio = studio.edit($("studio"), fullCatalog, lang);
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
  const show = await loadExhibition(catalog[current].id);
  if (stamp !== version) return;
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
