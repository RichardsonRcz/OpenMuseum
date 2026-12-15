import { normalizeSource, type Exhibition } from "./catalog";

type Read = (path: string) => Uint8Array;

const sha256 = async (data: Uint8Array) => {
  const digest = await crypto.subtle.digest("SHA-256", data as BufferSource);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

export async function checkAssets(catalog: Exhibition[], read: Read) {
  const images = new Map<string, string>();
  const models = new Map<string, string>();
  const sources = new Map<string, string>();

  for (const e of catalog)
    for (const a of e.items) {
      const imageHash = await sha256(read("art/" + a.image));
      const seenImage = images.get(imageHash);
      if (seenImage && seenImage !== a.image)
        throw Error(
          `Duplicate image content: ${seenImage} and ${a.image} in ${e.id}`,
        );
      images.set(imageHash, a.image);

      if (a.model) {
        const modelHash = await sha256(read("models/" + a.model));
        const seenModel = models.get(modelHash);
        if (seenModel && seenModel !== a.model)
          throw Error(
            `Duplicate model content: ${seenModel} and ${a.model} in ${e.id}`,
          );
        models.set(modelHash, a.model);
      }

      const source = normalizeSource(a.source);
      const seenSource = sources.get(source);
      if (seenSource && seenSource !== a.image)
        throw Error(
          `Duplicate source ${a.source}: ${seenSource} and ${a.image} in ${e.id}`,
        );
      sources.set(source, a.image);
    }
}
