import axios from "axios";
import * as cheerio from "cheerio";
import { urls } from "./lead-urls.js"; // <-- an array of linkedin profile urls
async function fetchMetadata(url) {
  try {
    const res = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      },
    });

    const $ = cheerio.load(res.data);

    const title = $('meta[property="og:title"]').attr("content") || "";
    const description =
      $('meta[property="og:description"]').attr("content") || "";

    return { url, title, description };
  } catch (err) {
    console.error(`Failed to fetch ${url}:`, err.message);
    return { url, title: "", description: "" };
  }
}

(async () => {
  const results = [];
  for (const url of urls) {
    const data = await fetchMetadata(url);
    results.push(data);
    break;
  }

  console.log(results);
})();
