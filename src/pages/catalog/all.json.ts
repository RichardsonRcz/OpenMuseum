import type { APIRoute } from "astro";
import { getCatalog } from "../../server/catalog-data";

export const GET: APIRoute = async () =>
  new Response(JSON.stringify(await getCatalog()), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
