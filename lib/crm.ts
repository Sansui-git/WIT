import { trackingKeys } from "@/lib/leadOrigin";
import { consultationConsentWording } from "@/lib/site";

/**
 * Hands consultation leads to the CRM. Server only: its address, its secret and its answers must not reach the browser
 * or the logs.
 */

const TIME_LIMIT_MS = 5000;

export interface CrmSettings {
  url: string;
  secret: string;
}

/** The CRM's settings, or null when forwarding is off: one is missing, or the address is not https. */
export function crmSettings(env: Record<string, string | undefined>): CrmSettings | null {
  const url = env.CRM_INTAKE_URL?.trim() ?? "";
  const secret = env.CRM_INTAKE_SECRET?.trim() ?? "";
  const usable = URL.canParse(url) && new URL(url).protocol === "https:";
  return usable && secret ? { url, secret } : null;
}

/** Whether the CRM accepts this as a submission's id. It refuses a lead without one. */
export function isSubmissionId(value: unknown): value is string {
  return (
    typeof value === "string" && value.length === 36 && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value)
  );
}

/** Text of at most `max` characters, or undefined (left out of the body) when there is none. */
function given(value: unknown, max = 500): string | undefined {
  return typeof value === "string" && value !== "" ? value.slice(0, max) : undefined;
}

/**
 * The body the CRM accepts. Only for a lead whose consent box was ticked. Values are cut where the CRM would cut them,
 * because it refuses a body over 16 KB.
 */
export function buildCrmBody(input: {
  submissionId: string;
  lead: {
    name: string;
    phone?: string;
    email?: string;
    postal?: string;
    interest?: string;
    who?: string;
    time?: string;
    message?: string;
  };
  /** What the browser sent. Only the page address and the tracking values are taken from it. */
  visit: Record<string, unknown>;
  userAgent: string | null;
  now: Date;
}) {
  const { submissionId, lead, visit, userAgent, now } = input;
  const utm = Object.fromEntries(
    trackingKeys.flatMap((key) => {
      const value = key.startsWith("utm_") ? given(visit[key]) : undefined;
      return value ? [[key.slice("utm_".length), value]] : [];
    })
  );
  const body = {
    submissionId,
    submittedAt: now.toISOString(),
    name: given(lead.name, 200),
    phone: given(lead.phone),
    email: given(lead.email),
    postal: given(lead.postal),
    interest: given(lead.interest),
    who: given(lead.who),
    time: given(lead.time),
    message: given(lead.message, 5000),
    consent: true,
    consentWording: consultationConsentWording,
    pageUrl: given(visit.pageUrl, 2000) ?? "", // the CRM refuses a lead without this field
    gclid: given(visit.gclid),
    fbclid: given(visit.fbclid, 5000),
    utm: Object.keys(utm).length > 0 ? utm : undefined,
    userAgent: given(userAgent),
  };
  return Object.fromEntries(Object.entries(body).filter(([, value]) => value !== undefined));
}

/** Sends a lead to the CRM. Never throws. */
export async function sendToCrm(
  body: object,
  { url, secret }: CrmSettings,
  fetchFn: typeof fetch = fetch
): Promise<"saved" | "not-saved"> {
  try {
    const res = await fetchFn(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(TIME_LIMIT_MS),
    });
    // The CRM answers {"ok":true}. Another page at a mistyped address can answer 200 too, and saves nothing.
    return res.status === 200 && (await res.json())?.ok === true ? "saved" : "not-saved";
  } catch {
    return "not-saved";
  }
}
