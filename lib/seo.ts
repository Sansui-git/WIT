import type { Metadata } from "next";
import { siteConfig } from "./site";

const baseUrl = siteConfig.url;

/** Social share image (1200×630) shown when a page is posted on Facebook, texted, etc. */
export const shareImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.companyName} — walk-in bathtubs installed in Edmonton`,
};

interface PageMetaOptions {
  title: string;
  description: string;
  /** Path beginning with "/" — used for the canonical URL. */
  path: string;
}

/**
 * Build consistent, SEO-friendly metadata for a page.
 * Includes canonical URL, Open Graph, and Twitter tags.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetaOptions): Metadata {
  const url = `${baseUrl}${path}`;
  const fullTitle = `${title} | ${siteConfig.companyName}`;
  // Town pages and guides each have their own share picture with the page's
  // title on it (made by app/share). Every other page uses the general one.
  const image = /^\/(guides|service-areas)\/[a-z0-9-]+$/.test(path)
    ? { ...shareImage, url: `/share${path}.png`, alt: title }
    : shareImage;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.companyName,
      locale: "en_CA",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
