import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";
import { guides, guideUpdatedLabel, type Guide } from "@/lib/guides";
import Icon from "./Icon";
import PageHero from "./PageHero";
import ConsultationCTA from "./ConsultationCTA";
import JsonLd from "./JsonLd";
import { breadcrumbSchema, guideArticleSchema } from "@/lib/structuredData";
import styles from "./GuideLayout.module.css";

interface GuideLayoutProps {
  guide: Guide;
  /** One or two sentences under the title. */
  intro: string;
  children: ReactNode;
}

/** Shared frame for every guide: heading, article body, other guides, call to action. */
export default function GuideLayout({ guide, intro, children }: GuideLayoutProps) {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Guides", href: "/guides" },
    { label: guide.title, href: `/guides/${guide.slug}` },
  ];
  // The next four in the list, wrapping round, so every guide gets linked to.
  const at = guides.findIndex((g) => g.slug === guide.slug);
  const others = [...guides.slice(at + 1), ...guides.slice(0, at)].slice(0, 4);

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={guideArticleSchema(guide)} />
      <PageHero eyebrow="Guide" title={guide.title} intro={intro} breadcrumbs={crumbs} />

      <section className="section section--sand">
        <div className="container container--narrow">
          <p className={styles.meta}>
            Written by {siteConfig.companyName}. Updated {guideUpdatedLabel(guide)}.
          </p>
          <article className={`prose ${styles.article}`}>{children}</article>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="more-guides">
        <div className="container">
          <h2 id="more-guides" className={styles.moreTitle}>
            More guides
          </h2>
          <div className="grid grid--2">
            {others.map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} className={`card ${styles.card}`}>
                <h3>{g.title}</h3>
                <p>{g.description}</p>
                <span className={styles.more}>
                  Read the guide
                  <Icon name="arrow-right" width={18} height={18} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-3">
            <Link href="/guides" className="btn btn--outline">
              See all guides
            </Link>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}
