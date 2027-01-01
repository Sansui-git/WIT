import type { MetadataRoute } from "next";
import { siteConfig, primaryNav, secondaryPages } from "@/lib/site";
import { towns } from "@/lib/towns";
import { guides } from "@/lib/guides";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  // Build from the navigation, plus the pages not in the primary nav.
  const paths = [
    ...primaryNav.map((n) => n.href),
    ...secondaryPages.map((n) => n.href),
    ...towns.map((t) => `/service-areas/${t.slug}`),
    ...guides.map((g) => `/guides/${g.slug}`),
    ...projects.map((p) => `/our-work/${p.slug}`),
    "/request-a-consultation",
    "/privacy-policy",
  ];

  // Date of the last real content update. Bump it when pages change.
  const lastModified = new Date("2027-01-01");

  // A guide carries its own "updated" date, so Google sees which ones changed.
  const guideDates = new Map(
    guides.map((g) => [`/guides/${g.slug}`, new Date(g.updated)]),
  );

  return paths.map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
    lastModified: guideDates.get(path) ?? lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority:
      path === "/"
        ? 1
        : path === "/request-a-consultation"
          ? 0.9
          : 0.7,
  }));
}
