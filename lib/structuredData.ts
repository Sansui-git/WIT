import { siteConfig, serviceAreas, faqs, pricing } from "./site";
import type { Town } from "./towns";
import type { Guide } from "./guides";
import type { Project } from "./projects";

/**
 * Builders for schema.org JSON-LD structured data.
 * Only factual business information is included — no ratings, review counts,
 * awards, or other claims that cannot be substantiated.
 */

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.companyName,
    alternateName: siteConfig.parentBrand,
    legalName: siteConfig.legalName,
    description: siteConfig.shortDescription,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.png`,
    image: [`${siteConfig.url}/og-image.jpg`, `${siteConfig.url}/images/hero.jpg`],
    priceRange: `From ${pricing.showerStartingPrice || pricing.startingPrice}`,
    currenciesAccepted: "CAD",
    telephone: siteConfig.phoneHref,
    email: siteConfig.email,
    areaServed: serviceAreas.map((name) => ({
      "@type": "City",
      name,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.regionCode,
      addressCountry: siteConfig.countryCode,
    },
    openingHoursSpecification: siteConfig.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    knowsAbout: [
      "Walk-in bathtubs",
      "Walk-in showers",
      "Tub-to-shower conversions",
      "Curbless and roll-in showers",
      "Accessible bathing",
      "Bathroom safety for seniors",
      "Mobility and aging in place",
      "Seniors Home Adaptation and Repair Program (SHARP)",
      "Home Accessibility Tax Credit",
    ],
    slogan: siteConfig.tagline,
    // Ties this site to our Google Business Profile. No rating is given here:
    // Google does not accept a business marking up its own reviews.
    sameAs: [
      siteConfig.google.profileUrl,
      siteConfig.facebookUrl,
      ...Object.values<string>(siteConfig.listings).filter(Boolean),
    ],
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  crumbs: { label: string; href: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${siteConfig.url}${c.href}`,
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.companyName,
    url: siteConfig.url,
    publisher: { "@id": `${siteConfig.url}/#business` },
  };
}

/** The service we offer in one town, tied back to the main business record. */
export function townServiceSchema(town: Town) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Walk-in bathtub and walk-in shower installation in ${town.name}`,
    serviceType: "Walk-in bathtub and walk-in shower installation",
    description: town.metaDescription,
    url: `${siteConfig.url}/service-areas/${town.slug}`,
    provider: { "@id": `${siteConfig.url}/#business` },
    areaServed: {
      "@type": "Place",
      name: town.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: siteConfig.region,
      },
    },
  };
}

/** A town page's own questions and answers. */
export function townFaqSchema(town: Town) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: town.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

/** A guide, as an article published by the business. */
export function guideArticleSchema(guide: Guide) {
  const url = `${siteConfig.url}/guides/${guide.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url,
    mainEntityOfPage: url,
    datePublished: guide.published,
    dateModified: guide.updated,
    image: `${siteConfig.url}/share/guides/${guide.slug}.png`,
    author: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#business`,
      name: siteConfig.companyName,
    },
    publisher: { "@id": `${siteConfig.url}/#business` },
  };
}

/** A finished job, as an article with its photos. */
export function projectSchema(project: Project) {
  const url = `${siteConfig.url}/our-work/${project.slug}`;
  const images = [project.after, project.before, ...(project.morePhotos ?? []).map((p) => p.src)]
    .filter((src): src is string => Boolean(src))
    .map((src) => `${siteConfig.url}${src}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.title,
    description: project.summary,
    url,
    mainEntityOfPage: url,
    datePublished: project.date,
    image: images,
    about: project.kind,
    contentLocation: { "@type": "Place", name: `${project.town}, ${siteConfig.region}` },
    author: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#business`,
      name: siteConfig.companyName,
    },
    publisher: { "@id": `${siteConfig.url}/#business` },
  };
}
