import { getSearchIndex } from "@/lib/search";

/**
 * GET /api/search-index — the ⌘K palette's document index.
 *
 * Prerendered at build time so it is a static file on the CDN, and fetched by
 * the palette the first time it opens. Before this existed the whole index was
 * serialized into the RSC payload of every page (~82 KB of markup per page)
 * whether or not anyone searched.
 */
export const dynamic = "force-static";

export async function GET() {
  const index = await getSearchIndex();
  return Response.json(index, {
    headers: {
      "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
