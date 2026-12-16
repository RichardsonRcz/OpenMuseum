import type { APIRoute } from "astro";
import { getCatalog } from "../../../server/catalog-data";

export async function getStaticPaths() {
  const catalog = await getCatalog();
  return catalog.map((e) => {
    const [museum, slug] = e.id.split("/");
    return { params: { museum, slug }, props: { exhibition: e } };
  });
}

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify(props.exhibition), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
