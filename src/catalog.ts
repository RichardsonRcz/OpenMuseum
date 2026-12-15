export type Pair = [string, string];
export const themes = {
  jade: ["Jade mountains", "青山墨韵"],
  nile: ["Nile sunset", "尼罗落日"],
  salon: ["Velvet salon", "绛红画廊"],
} satisfies Record<string, Pair>;
export type Theme = keyof typeof themes;
export interface Work {
  title: Pair;
  creator: string;
  date: string;
  text: Pair;
  image: string;
  model?: string;
  method?: "scan" | "model";
  yaw?: number;
  source: string;
  license: "CC0-1.0";
}
export interface Museum {
  name: Pair;
  city: Pair;
}
export interface Exhibition {
  m: Museum;
  id: string;
  title: Pair;
  theme: Theme;
  items: Work[];
}
export const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const validLink = (s: string) => {
  try {
    return new URL(s).protocol === "https:";
  } catch {
    return false;
  }
};
export function validate(e: Exhibition, has: (path: string) => boolean) {
  const pair = (p: Pair) =>
    Array.isArray(p) &&
    p.length === 2 &&
    p.every((str) => typeof str === "string" && str.trim());
  if (
    !pair(e.m?.name) ||
    !pair(e.m.city) ||
    !pair(e.title) ||
    !Array.isArray(e.items) ||
    !e.items.length ||
    !Object.hasOwn(themes, e.theme) ||
    e.id.split("/").length !== 2 ||
    !e.id.split("/").every((s) => slug.test(s))
  )
    throw Error("Invalid exhibition: " + e.id);
  e.items.forEach((a, i) => {
    if (
      !pair(a.title) ||
      !pair(a.text) ||
      !a.creator?.trim() ||
      !a.date?.trim() ||
      !validLink(a.source) ||
      a.license !== "CC0-1.0" ||
      !/^[a-zA-Z0-9_-]+\.webp$/.test(a.image) ||
      !has("art/" + a.image) ||
      (a.model !== undefined &&
        (!/^[a-zA-Z0-9_-]+\.glb$/.test(a.model) ||
          !has("models/" + a.model))) ||
      (a.method !== undefined && !["scan", "model"].includes(a.method)) ||
      (a.yaw !== undefined && !Number.isFinite(a.yaw))
    )
      throw Error("Invalid work " + (i + 1) + " in " + e.id);
  });
}
// Only self-contained, static meshes. Check before giving untrusted files to a loader.
export function checkGLB(data: ArrayBuffer) {
  const b = new DataView(data);
  if (
    b.byteLength < 28 ||
    b.getUint32(0, true) !== 0x46546c67 ||
    b.getUint32(4, true) !== 2 ||
    b.getUint32(8, true) !== b.byteLength ||
    b.getUint32(16, true) !== 0x4e4f534a
  )
    throw Error("Invalid GLB");
  const length = b.getUint32(12, true);
  if (length > 8 * 1024 * 1024) throw Error("GLB metadata too large");
  const json = JSON.parse(
    new TextDecoder().decode(new Uint8Array(data, 20, length)),
  );
  if (
    !json.meshes?.length ||
    !json.nodes?.length ||
    json.nodes.length > 8192 ||
    [...(json.buffers || []), ...(json.images || [])].some(
      (entry) => entry.uri != null,
    ) ||
    json.extensionsRequired?.some(
      (name: string) =>
        ![
          "KHR_mesh_quantization",
          "EXT_meshopt_compression",
          "KHR_materials_unlit",
          "KHR_texture_transform",
        ].includes(name),
    ) ||
    json.extensionsUsed?.includes("KHR_draco_mesh_compression") ||
    json.buffers?.reduce(
      (n: number, o: { byteLength: number }) => n + o.byteLength,
      0,
    ) >
      256 * 1024 * 1024
  )
    throw Error("Unsupported GLB");
}
export function asset(path: string, files?: Map<string, string>) {
  return files?.get(path) ?? import.meta.env.BASE_URL + path;
}
