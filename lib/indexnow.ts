import { siteConfig } from "./site";

/**
 * IndexNow: tells Bing (and the search engines that share its notices) which
 * pages changed, instead of waiting for them to look. Google does not take part.
 *
 * The key is public on purpose. It only proves the notice comes from this site,
 * because the same text is served at /<key>.txt (the file in /public).
 */
export const indexNowKey = "e7ef4d5254060170263062a47feb55b8";

/** Pages whose "last changed" date falls inside the last few days. */
export function changedSince(
  pages: { url: string; lastModified?: string | Date }[],
  days: number,
  now: Date = new Date(),
): string[] {
  const from = now.getTime() - days * 24 * 60 * 60 * 1000;
  return pages
    .filter((p) => p.lastModified && new Date(p.lastModified).getTime() >= from)
    .map((p) => p.url);
}

/** Sends the list and returns the answer's status code (200 or 202 is good). */
export async function sendIndexNow(urls: string[]): Promise<number> {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(siteConfig.url).host,
      key: indexNowKey,
      keyLocation: `${siteConfig.url}/${indexNowKey}.txt`,
      urlList: urls,
    }),
    cache: "no-store",
  });
  return response.status;
}
