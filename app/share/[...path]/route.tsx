import { ImageResponse } from "next/og";
import { siteConfig, phoneDisplay } from "@/lib/site";
import { towns } from "@/lib/towns";
import { guides } from "@/lib/guides";

/**
 * Share pictures (1200×630) for town pages and guides, e.g.
 * /share/guides/will-a-walk-in-tub-fit.png
 *
 * This is the picture Facebook, a text message or a Google profile post shows
 * beside a link. Each one carries the page's own title. A picture is drawn
 * the first time it is asked for, then kept by the host until the next
 * release; lib/seo.ts points each page at its picture.
 */

export const runtime = "edge";

const cards: Record<string, { label: string; title: string }> = {
  ...Object.fromEntries(
    towns.map((t) => [
      `service-areas/${t.slug}.png`,
      { label: "Free in-home visits", title: `Walk-In Tubs & Showers in ${t.name}` },
    ]),
  ),
  ...Object.fromEntries(
    guides.map((g) => [`guides/${g.slug}.png`, { label: "Guide", title: g.title }]),
  ),
};

const navy = "#12295e";
const brass = "#f0b429";

export function GET(_req: Request, { params }: { params: { path: string[] } }) {
  const key = params.path.join("/");
  const card = Object.hasOwn(cards, key) ? cards[key] : undefined;
  if (!card) return new Response("Not found", { status: 404 });
  const titleSize = card.title.length > 58 ? 62 : card.title.length > 40 ? 72 : 84;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: navy,
          color: "#ffffff",
          padding: "64px 72px",
          borderLeft: `20px solid ${brass}`,
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 5, color: brass }}>
          {card.label.toUpperCase()}
        </div>
        <div style={{ display: "flex", fontSize: titleSize, lineHeight: 1.12 }}>{card.title}</div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "2px solid #3d5aa8",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 38 }}>{siteConfig.companyName}</div>
            <div style={{ display: "flex", fontSize: 26, color: "#c6d4ef", marginTop: 6 }}>
              {siteConfig.url.replace(/^https?:\/\/(www\.)?/, "")}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 46, color: brass }}>{phoneDisplay}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
