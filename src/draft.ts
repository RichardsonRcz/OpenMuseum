import { zipSync, unzipSync, strToU8, strFromU8 } from "fflate";
import { validate, checkGLB, type Exhibition, type Work } from "./catalog";

export type Draft = {
  e: Exhibition;
  assets: Map<string, Blob>;
  selected: number;
};
export function paths(items: Work[]) {
  return new Set(
    items.flatMap((w) => [
      "art/" + w.image,
      ...(w.model ? ["models/" + w.model] : []),
    ]),
  );
}

export function dbRequest(action: (store: IDBObjectStore) => IDBRequest) {
  return new Promise<Draft | undefined>((resolve, reject) => {
    const db = indexedDB.open("openmuseum-studio", 1);
    db.onupgradeneeded = () => db.result.createObjectStore("drafts");
    db.onerror = () => reject(db.error);
    db.onsuccess = () => {
      const tx = db.result.transaction("drafts", "readwrite");
      const request = action(tx.objectStore("drafts"));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error);
      db.result.close();
    };
  });
}

const max = 48 * 1024 * 1024;
export function checkSize(assets: Map<string, Blob>) {
  let total = 0;
  for (const blob of assets.values()) total += blob.size;
  if (total > max) throw Error("48 MB");
}
export async function toWebp(file: Blob) {
  if (
    file.size > 20 * 1024 * 1024 ||
    !["image/png", "image/jpeg", "image/webp"].includes(file.type)
  )
    throw Error("image");
  const pic = await createImageBitmap(file);
  const c = document.createElement("canvas");
  try {
    const scale = Math.min(1, 2200 / Math.max(pic.width, pic.height));
    c.width = Math.max(1, Math.round(pic.width * scale));
    c.height = Math.max(1, Math.round(pic.height * scale));
    c.getContext("2d")!.drawImage(pic, 0, 0, c.width, c.height);
  } finally {
    pic.close();
  }
  return new Promise<Blob>((resolve, reject) =>
    c.toBlob(
      (b) => (b?.type === "image/webp" ? resolve(b) : reject(Error("WebP"))),
      "image/webp",
      0.91,
    ),
  );
}
export async function imageDHash(
  source: Blob | HTMLImageElement,
): Promise<bigint> {
  const c = document.createElement("canvas");
  c.width = 9;
  c.height = 8;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  if (source instanceof Blob) {
    const pic = await createImageBitmap(source);
    try {
      ctx.drawImage(pic, 0, 0, 9, 8);
    } finally {
      pic.close();
    }
  } else {
    ctx.drawImage(source, 0, 0, 9, 8);
  }
  const data = ctx.getImageData(0, 0, 9, 8).data;
  let hash = 0n;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const i = (y * 9 + x) * 4;
      const j = (y * 9 + x + 1) * 4;
      const l1 = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      const l2 = 0.299 * data[j] + 0.587 * data[j + 1] + 0.114 * data[j + 2];
      if (l1 > l2) hash |= 1n << BigInt(y * 8 + x);
    }
  }
  return hash;
}
export function dhashDistance(a: bigint, b: bigint): number {
  let diff = a ^ b;
  let n = 0;
  while (diff) {
    diff &= diff - 1n;
    n++;
  }
  return n;
}
export async function exportZip(d: Draft, library: Exhibition[]) {
  const { m, id, title, theme, items } = d.e;
  const [museum, name] = id.split("/");
  const files: Record<string, Uint8Array> = {};
  const encode = (o: unknown) => strToU8(JSON.stringify(o, null, 2) + "\n");
  if (!library.some((a) => a.id.startsWith(museum + "/")))
    files["museums/" + museum + "/museum.json"] = encode(m);
  files["museums/" + id + "/exhibition.json"] = encode({ title, theme, items });
  for (const [path, blob] of d.assets)
    files["public/" + path] = new Uint8Array(await blob.arrayBuffer());
  const buffer = zipSync(files, { level: 0 });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([buffer.slice().buffer], { type: "application/zip" }),
  );
  a.download = museum + "-" + name + ".zip";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
export async function importZip(file: File, library: Exhibition[]) {
  if (file.size > max + 1024 * 1024) throw Error("Size");
  const files = unzipSync(new Uint8Array(await file.arrayBuffer()), {
    filter: (f) =>
      f.compression === 0 &&
      f.size === f.originalSize &&
      /^(museums\/[a-z0-9-]+\/(museum|[a-z0-9-]+\/exhibition)\.json|public\/(art|models)\/[a-zA-Z0-9_-]+\.(webp|glb))$/.test(
        f.name,
      ),
  });
  const names = Object.keys(files).filter((f) =>
    f.endsWith("/exhibition.json"),
  );
  if (names.length !== 1) throw Error("Choose a single exhibition");
  const key = names[0],
    id = key.split("/").slice(1, 3).join("/"),
    museum = id.split("/")[0];
  const parse = (path: string) => {
    if (!files[path] || files[path].length > 1024 * 1024)
      throw Error("metadata");
    return JSON.parse(strFromU8(files[path]));
  };
  const m =
    library.find((a) => a.id.startsWith(museum + "/"))?.m ??
    parse("museums/" + museum + "/museum.json");
  const e: Exhibition = { ...parse(key), m, id };
  const shared = paths(library.flatMap((a) => a.items));
  validate(e, (path) => shared.has(path) || !!files["public/" + path]);
  const assets = new Map<string, Blob>();
  for (const path of paths(e.items)) {
    if (shared.has(path)) continue;
    const data = files["public/" + path].slice().buffer;
    if (path.startsWith("models/")) {
      checkGLB(data);
      assets.set(path, new Blob([data], { type: "model/gltf-binary" }));
    } else {
      const blob = new Blob([data], { type: "image/webp" });
      const head = new TextDecoder().decode(data.slice(8, 12));
      if (head !== "WEBP") throw Error("WebP");
      const preview = await createImageBitmap(blob);
      preview.close();
      assets.set(path, blob);
    }
  }
  checkSize(assets);
  return { e, selected: 0, assets };
}
