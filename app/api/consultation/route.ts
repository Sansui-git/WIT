import { NextResponse } from "next/server";
import { Resend } from "resend";
import { buildCrmBody, crmSettings, isSubmissionId, sendToCrm, submissionIdFor } from "@/lib/crm";
import { siteConfig } from "@/lib/site";

/**
 * Consultation request endpoint.
 *
 * Validates the submission server-side and emails the lead to your business
 * inbox using Resend (https://resend.com).
 *
 * ---------------------------------------------------------------------------
 *  SETUP (one time):
 *   1. Create a free account at https://resend.com and create an API key.
 *   2. Add these environment variables (in Vercel: Settings → Environment
 *      Variables — or in a local .env.local file):
 *
 *        RESEND_API_KEY   = your Resend API key            (required to send)
 *        LEAD_TO_EMAIL    = where leads should arrive       (optional;
 *                           defaults to the business email in lib/site.ts)
 *        LEAD_FROM_EMAIL  = the "from" address              (optional;
 *                           defaults to Resend's test sender)
 *
 *   3. IMPORTANT — the "from" address:
 *      - To send to any inbox in production, verify your domain in Resend
 *        (Resend → Domains) and set LEAD_FROM_EMAIL to something on it,
 *        e.g. "Website <website@yourdomain.ca>".
 *      - Before you verify a domain, Resend's test sender
 *        "onboarding@resend.dev" only delivers to the email address that owns
 *        the Resend account. That's fine for a first test.
 *
 *  If RESEND_API_KEY is not set on the live site, the endpoint returns an error
 *  so the visitor is told to call: a "thank you" would lose the request. On a
 *  preview or a local copy it logs the request and returns success.
 *
 *  THE CRM (optional): with CRM_INTAKE_URL (an https address) and
 *  CRM_INTAKE_SECRET both set, each lead is also saved in the CRM. The visitor
 *  then sees success when the CRM or the email accepted the lead, and the
 *  email's subject starts "NOT SAVED TO CRM:" when the CRM did not. Without
 *  RESEND_API_KEY, only the CRM can accept it.
 * ---------------------------------------------------------------------------
 */

/** Seconds the host gives a request. The CRM gets 5 of them and the email 10. */
export const maxDuration = 30;
const EMAIL_LIMIT_MS = 10_000;

interface Lead {
  name: string;
  phone?: string;
  email?: string;
  postal?: string;
  interest?: string;
  who?: string;
  time?: string;
  message?: string;
}

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const LEAD_TO_EMAIL = process.env.LEAD_TO_EMAIL || siteConfig.email;
const LEAD_FROM_EMAIL =
  process.env.LEAD_FROM_EMAIL ||
  `${siteConfig.companyName} <onboarding@resend.dev>`;

/** One tidy line of text, cut to a sensible length. */
function line(value: unknown, max = 200): string {
  return typeof value === "string"
    ? value.replace(/\s+/g, " ").trim().slice(0, max)
    : "";
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(value);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildEmail(lead: Lead): { subject: string; text: string; html: string } {
  const rows: [string, string | undefined][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Postal code", lead.postal],
    ["Interested in", lead.interest],
    ["Who it's for", lead.who],
    ["Best time to reach", lead.time],
    ["Message", lead.message],
  ];
  const present = rows.filter(([, v]) => v && v.length > 0) as [string, string][];

  const subject = `New consultation request — ${lead.name}${
    lead.interest ? ` (${lead.interest})` : ""
  }`;

  const text = present.map(([k, v]) => `${k}: ${v}`).join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1f2937; max-width: 560px;">
      <h2 style="color: #1c3d8f; margin: 0 0 4px;">New consultation request</h2>
      <p style="color: #47546a; margin: 0 0 16px;">
        Submitted through ${escapeHtml(siteConfig.companyName)} website.
      </p>
      <table style="width: 100%; border-collapse: collapse;">
        ${present
          .map(
            ([k, v]) => `
          <tr>
            <td style="padding: 8px 12px; background: #eef3fb; border: 1px solid #dbe4f0; font-weight: bold; white-space: nowrap; vertical-align: top;">${escapeHtml(
              k
            )}</td>
            <td style="padding: 8px 12px; border: 1px solid #dbe4f0;">${escapeHtml(
              v
            ).replace(/\n/g, "<br>")}</td>
          </tr>`
          )
          .join("")}
      </table>
      <p style="color: #47546a; font-size: 13px; margin-top: 16px;">
        Reply directly to this email to respond${
          lead.email ? ` to ${escapeHtml(lead.email)}` : ""
        }.
      </p>
    </div>`;

  return { subject, text, html };
}

async function deliverLead(lead: Lead, subjectPrefix = ""): Promise<"sent" | "logged"> {
  if (!RESEND_API_KEY) {
    if (process.env.VERCEL_ENV === "production") {
      throw new Error("RESEND_API_KEY is not set on the live site");
    }
    console.info(
      `[consultation-request] RESEND_API_KEY not set — logging lead for ${siteConfig.companyName}:`,
      JSON.stringify(lead)
    );
    return "logged";
  }

  const resend = new Resend(RESEND_API_KEY);
  const { subject, text, html } = buildEmail(lead);

  const message = { from: LEAD_FROM_EMAIL, to: [LEAD_TO_EMAIL], subject: subjectPrefix + subject, text, html };
  // Let the business reply straight to the customer when an email is given.
  let { error } = await resend.emails.send(
    lead.email ? { ...message, replyTo: lead.email } : message
  );
  // An odd address can be refused as the reply address. The request matters
  // more, and the address is in the email itself, so send once more without it.
  if (error && lead.email) ({ error } = await resend.emails.send(message));

  if (error) {
    throw new Error(error.message || "Resend send failed");
  }
  return "sent";
}

/** The promise's result, or an error when it takes too long. */
async function withinLimit<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const limit = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("The email took too long")), ms);
  });
  try {
    return await Promise.race([promise, limit]);
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== "object") throw new Error("not an object");
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without processing.
  if (typeof body.leave_blank === "string" && body.leave_blank.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = line(body.name);
  const phone = line(body.phone);
  const email = line(body.email);
  const postal = line(body.postal);
  const consent = body.consent;

  // Null when the browser sent none.
  const givenId = body.submissionId || null;
  const crm = crmSettings(process.env);

  const errors: string[] = [];
  if (!name) errors.push("name");
  if (!phone || phone.replace(/[^0-9]/g, "").length < 7) errors.push("phone");
  if (email && !isEmail(email)) errors.push("email");
  if (postal && !/^[A-Za-z]\d[A-Za-z]\s?\d[A-Za-z]\d$/.test(postal)) {
    errors.push("postal");
  }
  if (!consent || consent === "false") errors.push("consent");
  if (crm && givenId !== null && !isSubmissionId(givenId)) errors.push("submissionId");

  if (errors.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Validation failed.", fields: errors },
      { status: 400 }
    );
  }

  const lead: Lead = {
    name,
    phone: phone || undefined,
    email: email || undefined,
    postal: postal ? postal.toUpperCase() : undefined,
    interest: line(body.interest) || undefined,
    who: line(body.who) || undefined,
    time: line(body.time) || undefined,
    message:
      typeof body.message === "string"
        ? body.message.trim().slice(0, 5000)
        : undefined,
  };

  // The CRM goes first: the email's subject says whether it has the lead.
  let saved = false;
  if (crm) {
    const now = new Date();
    const submissionId = isSubmissionId(givenId) ? givenId : submissionIdFor(lead, now);
    const userAgent = request.headers.get("user-agent");
    const crmBody = buildCrmBody({ submissionId, lead, visit: body, userAgent, now });
    saved = (await sendToCrm(crmBody, crm)) === "saved";
    if (!saved) console.error("Lead not saved to CRM");
  }

  let accepted = saved;
  try {
    if (crm) {
      const sending = deliverLead(lead, saved ? "" : "NOT SAVED TO CRM: ");
      if ((await withinLimit(sending, EMAIL_LIMIT_MS)) === "sent") accepted = true;
    } else {
      await deliverLead(lead);
      accepted = true;
    }
  } catch (err) {
    console.error("[consultation-request] Failed to deliver lead:", err);
  }

  if (!accepted) {
    return NextResponse.json(
      { ok: false, error: "Could not send your request. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
