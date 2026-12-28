import axios from "axios";
import type { PixabayResponse } from "../src/types/pixabay.js";

declare const process: { env: { PIXABAY_API_KEY?: string } };

export async function GET(request: Request): Promise<Response> {
  const key = process.env.PIXABAY_API_KEY;
  if (!key) return new Response("Search is unavailable", { status: 503 });

  const params = new URL(request.url).searchParams;
  const query = params.get("q")?.trim();
  const page = Number(params.get("page"));
  if (!query || query.length > 100 || !Number.isSafeInteger(page) || page < 1) {
    return new Response("Invalid search parameters", { status: 400 });
  }

  try {
    const { data } = await axios.get<PixabayResponse>("https://pixabay.com/api/", {
      params: {
        key,
        q: query,
        page,
        per_page: 15,
        image_type: "photo",
        orientation: "horizontal",
        safesearch: true,
      },
      timeout: 10000,
    });
    const result: PixabayResponse = {
      totalHits: data.totalHits,
      hits: data.hits.map(({ webformatURL, largeImageURL, tags }) => ({
        webformatURL,
        largeImageURL,
        tags,
      })),
    };
    return Response.json(result, {
      headers: { "Cache-Control": "public, max-age=0, s-maxage=86400" },
    });
  } catch {
    return new Response("Image search failed", { status: 502 });
  }
}
