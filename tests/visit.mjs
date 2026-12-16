// Exercise the built site, including its /OpenMuseum/ base path.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { preview } from "astro";
import { chromium } from "playwright";
import { unzipSync, strFromU8 } from "fflate";

const server = await preview({ server: { host: "127.0.0.1", port: 4558 } });
let browser;
try {
  browser = await chromium.launch({
    args: [
      "--use-fake-ui-for-media-stream",
      "--use-fake-device-for-media-stream",
      "--enable-unsafe-swiftshader",
    ],
  });
  const p = await browser.newPage({ locale: "en-US" });
  p.setDefaultTimeout(20000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("dialog", (d) => d.accept());
  const home = "http://127.0.0.1:" + server.port + "/OpenMuseum/";
  await p.goto(home);
  const thumbSrc = await p.locator("#grid img").first().getAttribute("src");
  assert(thumbSrc?.includes("/thumbs/"), "Grid card should load thumbnail");
  await p.click("#tabTrails");
  assert.equal(await p.locator("#grid .card").count(), 5);
  await p.click("#tabExhibitions");
  const allRes = await fetch(home + "catalog/all.json");
  assert.equal(allRes.status, 200);
  const allCatalog = await allRes.json();
  const checks = [];
  const seenCheck = new Set();
  for (const exh of allCatalog) {
    for (const item of exh.items) {
      for (const img of [
        item.image,
        ...(item.views ?? []).map((v) => v.image),
      ]) {
        if (seenCheck.has(img)) continue;
        seenCheck.add(img);
        const thumbName = img.replace(/\.(webp|jpe?g|png)$/i, ".webp");
        checks.push([img, thumbName]);
      }
    }
  }
  for (let i = 0; i < checks.length; i += 32) {
    await Promise.all(
      checks.slice(i, i + 32).map(async ([img, thumbName]) => {
        const [artHead, thumbHead] = await Promise.all([
          fetch(home + "art/" + img, { method: "HEAD" }),
          fetch(home + "thumbs/" + thumbName, { method: "HEAD" }),
        ]);
        assert.equal(artHead.status, 200, `Missing art asset: ${img}`);
        assert.equal(
          thumbHead.status,
          200,
          `Missing thumb asset: ${thumbName}`,
        );
      }),
    );
  }
  assert.equal(await p.locator("#themeFilter").count(), 0);
  await p.click('a[href="#/smithsonian/relief/0"].card');
  await p.waitForFunction(() => {
    const flat = document.querySelector("#flat");
    const model = document.querySelector("#model");
    const camera = document.querySelector("#camera");
    return (
      flat?.getAttribute("aria-pressed") === "true" &&
      model?.getAttribute("aria-pressed") === "false" &&
      camera?.getAttribute("aria-pressed") === "false" &&
      getComputedStyle(flat).color === "rgb(0, 0, 0)" &&
      getComputedStyle(model).color === "rgb(255, 255, 255)" &&
      getComputedStyle(camera).color === "rgb(255, 255, 255)" &&
      !document.querySelector("#photo").hidden
    );
  });
  await p.click("#model");
  await p.waitForSelector("#parts:visible");
  await p.waitForFunction(
    () =>
      getComputedStyle(document.querySelector("#model")).color ===
        "rgb(0, 0, 0)" &&
      getComputedStyle(document.querySelector("#flat")).color ===
        "rgb(255, 255, 255)",
  );
  await p.click("[data-part=lid]");
  await p.click("[data-part=body]");
  await p.selectOption("#theme", "nile");
  await p.waitForSelector("#parts:visible");
  await p.click("#camera");
  await p.waitForFunction(
    () =>
      document.querySelector("video").videoWidth > 0 &&
      !document.querySelector("#photo").offsetWidth,
  );
  await p.click("#right");
  await p.waitForFunction(
    () =>
      !document.querySelector("video").srcObject &&
      location.hash.endsWith("/1") &&
      document.querySelector("#flat")?.getAttribute("aria-pressed") === "true",
  );
  await p.click("#model");
  await p.waitForSelector("#parts:visible");
  await p.click("#right");
  await p.waitForFunction(
    () =>
      location.hash.endsWith("/2") &&
      document.querySelector("#work")?.textContent?.includes("Cosmic Buddha") &&
      document.querySelector("#flat")?.getAttribute("aria-pressed") === "true",
  );
  await p.click("#model");
  await p.waitForFunction(() =>
    document.querySelector("#hint").textContent.includes("3D scan"),
  );
  assert(await p.locator("#parts").isHidden());
  await p.goto(home + "#/national-treasures-195/prohibited-from-export/2");
  await p.waitForSelector("#angles:visible button");
  assert((await p.locator("#angles button").count()) >= 2);
  const firstSrc = await p.locator("#photo").getAttribute("src");
  await p.locator("#angles button").nth(1).click();
  await p.waitForFunction(
    (prev) =>
      document.querySelector("#photo")?.getAttribute("src") !== prev &&
      document
        .querySelectorAll("#angles button")[1]
        ?.getAttribute("aria-pressed") === "true",
    firstSrc,
  );
  await p.goto(home + "#/the-met/egypt/0");
  await p.waitForFunction(() =>
    document.querySelector("#index")?.textContent?.includes("1005"),
  );
  await p.evaluate(() => {
    window.__stripRef = document.querySelector("#strip a");
  });
  await p.click("#right");
  await p.waitForFunction(
    () =>
      location.hash === "#/the-met/egypt/1" &&
      document.querySelector("#index")?.textContent?.includes("0002 / 1005"),
  );
  assert(
    await p.evaluate(
      () => window.__stripRef === document.querySelector("#strip a"),
    ),
    "Strip DOM nodes should be reused across steps within same exhibition",
  );
  await p.click("#index");
  await p.waitForSelector("#catalogDrawer:visible");
  await p.fill("#jumpNumber", "500");
  await p.click("#jumpGo");
  await p.waitForFunction(() => location.hash === "#/the-met/egypt/499");
  await p.goto(home + "#random");
  await p.waitForFunction(() => location.hash.startsWith("#/"));
  await p.click("#lang");
  await p.click("#studioLink");
  await p.selectOption("#museum", "smithsonian");
  await p.click("#library button:nth-child(1)");
  await p.click("#library button:nth-child(2)");
  await p.selectOption("#libraryScope", "all");
  await p.fill("#librarySearch", "夜巡");
  assert.equal(await p.locator("#library button").count(), 1);
  await p.fill("#librarySearch", "");
  await p.click("#up");
  await p.click(".themes button:nth-child(4)");
  await p.waitForFunction(() =>
    document.getElementById("status").textContent.includes("本地草稿"),
  );
  await p.reload();
  await p.waitForSelector("#list button");
  assert.equal(await p.locator("#list button").count(), 2);
  assert.match(await p.locator("#list button").first().textContent(), /方彝/);
  await p.click("#preview");
  await p.waitForSelector("#model:visible");
  await p.click("#model");
  await p.waitForSelector("#parts:visible");
  assert.equal(await p.locator("#hall").getAttribute("data-theme"), "salon");
  await p.click("#back");
  await p.selectOption("#museum", "");
  const fill = async (selector, texts) => {
    const fields = p.locator(selector);
    for (const [i, text] of texts.entries()) await fields.nth(i).fill(text);
  };
  await fill("#details input", [
    "test-museum",
    "测试",
    "Test",
    "城市",
    "City",
    "新展",
    "New Show",
    "my-new-show",
  ]);
  await p.click("#newWork");
  await fill("#workFields input", [
    "测试重复",
    "Dup Test",
    "Hokusai",
    "1831",
    "https://www.metmuseum.org/art/collection/search/45434?ft=wave",
  ]);
  await p.waitForSelector("#dupNotice:visible #reuseWork");
  await p.click("#reuseWork");
  await p.waitForFunction(() =>
    document.getElementById("status").textContent.includes("复用"),
  );
  await p.click("#remove");
  await p.click("#newWork");
  await p.click("#export");
  await p.waitForSelector("#status.error");
  await fill("#workFields input", [
    "佛像",
    "Buddha",
    "China",
    "550–577",
    "https://asia.si.edu/",
  ]);
  await fill("#workFields textarea", ["导览", "Guide"]);
  await p.selectOption("#licenseSelect", "CC-BY-4.0");
  await p.click("#export");
  await p.waitForSelector("#status.error");
  await p.fill("#attributionInput", "Test Museum, CC BY 4.0");
  await p.setInputFiles("#photoFile", "public/art/45434.webp");
  await p.waitForSelector('#sample[src^="blob:"]:visible');
  await p.selectOption("#licenseSelect", "MUSEUM-TERMS");
  await p.waitForFunction(() => document.getElementById("sample").hidden);
  await p.click("#export");
  await p.waitForSelector("#status.error");
  await p.selectOption("#licenseSelect", "CC-BY-SA-4.0");
  await p.waitForSelector("#rightsInput:visible");
  await p.click("#export");
  await p.waitForSelector("#status.error");
  await p.fill(
    "#rightsInput",
    "https://creativecommons.org/licenses/by-sa/4.0/",
  );
  await p.selectOption("#licenseSelect", "CC-BY-4.0");
  await p.setInputFiles("#modelFile", "public/models/cosmic.glb");
  await p.waitForSelector('#sample[src^="blob:"]:visible');
  const downloaded = p.waitForEvent("download");
  await p.click("#export");
  const bytes = await readFile(await (await downloaded).path());
  const files = unzipSync(bytes);
  const record = JSON.parse(
    strFromU8(files["museums/test-museum/my-new-show/exhibition.json"]),
  );
  assert.equal(record.items[0].license, "CC-BY-4.0");
  assert.equal(record.items[0].attribution, "Test Museum, CC BY 4.0");
  assert(files["museums/test-museum/museum.json"]);
  assert(files["public/models/" + record.items[0].model]);
  assert(files["public/art/" + record.items[0].image]);
  await p.click("#clearDraft");
  await p.setInputFiles("#openZip", {
    name: "demo.zip",
    mimeType: "application/zip",
    buffer: bytes,
  });
  await p.waitForSelector("#list button");
  await p.setViewportSize({ width: 390, height: 844 });
  await p.click("#preview");
  await p.waitForSelector("#model:visible");
  await p.click("#model");
  await p.waitForFunction(
    () =>
      document.querySelector("#photo").hidden &&
      document.querySelector("canvas"),
  );
  assert.equal(await p.locator("#work").textContent(), "佛像");
  assert.match(await p.locator("#credit").textContent(), /Test Museum/);
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  assert.deepEqual(errors, []);
  console.log(
    "Verified scan parts, camera, random visit, draft persistence, GLB cover, export and mobile reimport.",
  );
} finally {
  await browser?.close();
  await server.stop();
}
