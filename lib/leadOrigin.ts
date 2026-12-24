/** What the consultation form sends along with what the visitor typed. Runs in the browser. */

/** Values an ad or a campaign link puts in the page address. */
export const trackingKeys = [
  "gclid",
  "fbclid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

/** The tracking values present in a page address, as they are. */
export function trackingValues(pageUrl: string): Record<string, string> {
  const params = new URL(pageUrl).searchParams;
  return Object.fromEntries(
    trackingKeys.flatMap((key) => {
      const value = params.get(key);
      return value ? [[key, value]] : [];
    })
  );
}

/** A random UUID. Older browsers (Safari before 15.4) have no crypto.randomUUID, and must still be able to send the form. */
export function newSubmissionId(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return hex.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
}
