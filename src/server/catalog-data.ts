import { existsSync, readFileSync } from "node:fs";
import {
  checkGLB,
  validate,
  type Exhibition,
  type ExhibitionSummary,
  type Museum,
} from "../catalog";
import { checkAssets } from "../dedupe";

let cached: Promise<Exhibition[]> | undefined;

export function getCatalog(): Promise<Exhibition[]> {
  return (cached ??= (async () => {
    const museums = import.meta.glob<Museum>("../../museums/*/museum.json", {
      eager: true,
      import: "default",
    });
    const exhibitions = import.meta.glob<Exhibition>(
      "../../museums/*/*/exhibition.json",
      { eager: true, import: "default" },
    );
    const catalog = Object.entries(exhibitions)
      .map(([path, e]) => {
        const [, , , museum, slug] = path.split("/");
        const m = museums["../../museums/" + museum + "/museum.json"];
        const show = { ...e, m, id: museum + "/" + slug };
        validate(show, (p) => existsSync("public/" + p));
        for (const { model } of show.items)
          if (model)
            checkGLB(
              Uint8Array.from(readFileSync("public/models/" + model)).buffer,
            );
        return show;
      })
      .sort(
        (a, b) =>
          Number(!!b.items[0].model) - Number(!!a.items[0].model) ||
          b.id.localeCompare(a.id),
      );
    await checkAssets(catalog, (p) => readFileSync("public/" + p));
    return catalog;
  })());
}

export function summarizeCatalog(catalog: Exhibition[]): ExhibitionSummary[] {
  return catalog.map((e) => ({
    id: e.id,
    m: e.m,
    title: e.title,
    theme: e.theme,
    count: e.items.length,
    cover: {
      title: e.items[0].title,
      image: e.items[0].image,
      ...(e.items[0].model ? { model: e.items[0].model } : {}),
    },
  }));
}
