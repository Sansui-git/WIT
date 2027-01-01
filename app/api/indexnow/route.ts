import { NextResponse } from "next/server";
import sitemap from "@/app/sitemap";
import { changedSince, sendIndexNow } from "@/lib/indexnow";

export const dynamic = "force-dynamic";

/**
 * Called once a day by Vercel (see vercel.json). Sends Bing the pages whose
 * date in the sitemap is from the last two days. On most days there are none,
 * so nothing is sent. To announce a change, bump that page's date.
 */
export async function GET(request: Request) {
  // Only the live site may send notices, never a preview or a test build.
  if (process.env.VERCEL_ENV !== "production") {
    return NextResponse.json({ sent: 0, note: "Not the live site" });
  }
  // If CRON_SECRET is set in Vercel, Vercel sends it along and we insist on it.
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Not allowed" }, { status: 401 });
  }

  const urls = changedSince(sitemap(), 2);
  if (urls.length === 0) return NextResponse.json({ sent: 0 });

  try {
    const status = await sendIndexNow(urls);
    const ok = status === 200 || status === 202;
    if (!ok) console.error(`[indexnow] answered ${status}`);
    return NextResponse.json({ sent: ok ? urls.length : 0, status }, { status: ok ? 200 : 502 });
  } catch (error) {
    console.error("[indexnow] could not send", error);
    return NextResponse.json({ sent: 0 }, { status: 502 });
  }
}
