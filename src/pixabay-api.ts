import axios from "axios";
import type { PixabayResponse } from "./types/pixabay";
import { PER_PAGE } from "./pagination";

export const getImagesByQuery = async (
  query: string,
  page: number
): Promise<PixabayResponse> => {
  const url = import.meta.env.DEV ? "https://pixabay.com/api/" : "/api/images";
  const response = await axios.get<PixabayResponse>(url, {
    params: {
      q: query,
      page,
      per_page: PER_PAGE,
      image_type: "photo",
      orientation: "horizontal",
      safesearch: true,
      key: import.meta.env.DEV ? import.meta.env.VITE_PIXABAY_API_KEY : undefined,
    },
  });
  return response.data;
};
