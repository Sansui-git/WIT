import { createHash } from "node:crypto";
import { trackingKeys } from "@/lib/leadOrigin";
import { consultationConsentWording } from "@/lib/site";

/**
 * Hands consultation leads to the CRM. Server only: its address, its secret and its answers must not reach the browser
 * or the logs.
 */

const TIME_LIMIT_MS = 5000;
/** The CRM refuses a body over 16 KB. */
const MAX_BODY_BYTES = 15_000;
const MAX_MESSAGE_LENGTH = 5000;
const CUT_NOTE = " [cut: the full message is in the email]";

export interface CrmLead {
  name: string;
  phone?: string;
  email?: string;
  postal?: string;
  interest?: string;
  who?: string;
  time?: string;
  message?: string;
}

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

/**
 * An id for a request that came without one. The same request on the same day in Alberta gets the same id, so that the
 * CRM sees a retry as one lead.
 */
export function submissionIdFor(lead: CrmLead, now: Date): string {
  const day = now.toLocaleDateString("en-CA", { timeZone: "America/Edmonton" });
  const { name, phone, email, postal, interest, who, time, message } = lead;
  const parts = [day, name, phone, email, postal, interest, who, time, message].map((part) => part ?? "");
  const hex = createHash("sha256").update(JSON.stringify(parts)).digest("hex");
  // Version 8 is for ids made in one's own way.
  return hex.replace(/^(.{8})(.{4}).(.{3}).(.{3})(.{12}).*$/, "$1-$2-8$3-8$4-$5");
}

/** Text of at most `max` characters, or undefined (left out of the body) when there is none. */
function given(value: unknown, max = 500): string | undefined {
  return typeof value === "string" && value !== "" ? value.slice(0, max) : undefined;
}

/**
 * The body the CRM accepts. Only for a lead whose consent box was ticked. Values are cut where the CRM would cut them,
 * and the message further when the body would still be too big.
 */
export function buildCrmBody(input: {
  submissionId: string;
  lead: CrmLead;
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
    message: given(lead.message, Infinity),
    consent: true,
    consentWording: consultationConsentWording,
    pageUrl: given(visit.pageUrl) ?? "", // the CRM refuses a lead without this field
    gclid: given(visit.gclid),
    fbclid: given(visit.fbclid, 5000),
    utm: Object.keys(utm).length > 0 ? utm : undefined,
    userAgent: given(userAgent),
  };
  return withFittingMessage(Object.fromEntries(Object.entries(body).filter(([, value]) => value !== undefined)));
}

/** The body with its message as it is when that fits, or else with as much of it as does, and a note that it was cut. */
function withFittingMessage(body: Record<string, unknown>): Record<string, unknown> {
  const message = body.message;
  if (typeof message !== "string") return body;
  const fits = (text: string) =>
    text.length <= MAX_MESSAGE_LENGTH &&
    Buffer.byteLength(JSON.stringify({ ...body, message: text })) <= MAX_BODY_BYTES;
  if (fits(message)) return body;
  // Half of an emoji at the end is dropped.
  const cutAt = (length: number) => message.slice(0, length).replace(/[\uD800-\uDBFF]$/, "") + CUT_NOTE;
  let [low, high] = [0, Math.min(message.length, MAX_MESSAGE_LENGTH)];
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (fits(cutAt(middle))) low = middle;
    else high = middle - 1;
  }
  return { ...body, message: cutAt(low) };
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
