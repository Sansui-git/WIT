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

/** The address a visitor arrived at from an ad or a campaign link, and the tracking values in it. */
export interface Landing {
  landingUrl: string;
  values: Record<string, string>;
}

/** The landing to remember at this page address: the first one with values, until a new ad click brings another. */
export function keptLanding(saved: Landing | null, pageUrl: string): Landing | null {
  const values = trackingValues(pageUrl);
  const newClick = (["gclid", "fbclid"] as const).some((key) => values[key] && values[key] !== saved?.values[key]);
  if (saved && !newClick) return saved;
  return Object.keys(values).length > 0 ? { landingUrl: pageUrl, values } : null;
}

const LANDING_KEY = "landing";
/** A function, because a browser that blocks storage throws as soon as it is asked for. */
type GetStorage = () => Pick<Storage, "getItem" | "setItem">;

/** The landing remembered in this browser tab, or null when there is none or storage cannot be used. */
export function readLanding(getStorage: GetStorage): Landing | null {
  try {
    const { landingUrl, values } = JSON.parse(getStorage().getItem(LANDING_KEY) ?? "null");
    const known = trackingKeys.flatMap((key) => (values[key] && typeof values[key] === "string" ? [[key, values[key]]] : []));
    return typeof landingUrl === "string" && known.length > 0 ? { landingUrl, values: Object.fromEntries(known) } : null;
  } catch {
    return null;
  }
}

/** Remembers the landing for this browser tab. Without usable storage it does nothing. */
export function rememberLanding(getStorage: GetStorage, pageUrl: string): void {
  const saved = readLanding(getStorage);
  const kept = keptLanding(saved, pageUrl);
  if (!kept || kept === saved) return;
  try {
    getStorage().setItem(LANDING_KEY, JSON.stringify(kept));
  } catch {
    // The form then uses its own page address.
  }
}

/** The tracking values to send with the form: those of the landing, or else of the form's own page address. */
export function visitValues(getStorage: GetStorage, pageUrl: string): Record<string, string> {
  return keptLanding(readLanding(getStorage), pageUrl)?.values ?? {};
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
