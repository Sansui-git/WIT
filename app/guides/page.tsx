import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { guides } from "@/lib/guides";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import ConsultationCTA from "@/components/ConsultationCTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/structuredData";
import styles from "@/components/GuideLayout.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Guides: Walk-In Tubs, Costs & Bathroom Safety",
  description:
    "Plain-language guides for seniors and families: what changes the price of a walk-in tub, whether one is worth it, and a checklist for a safer bathroom.",
  path: "/guides",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Guides", href: "/guides" },
];

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Guides"
        title="Plain answers before you decide"
        intro="Short, honest guides for seniors and the families helping them. No sales pitch, just what we would want to know in your place."
        breadcrumbs={crumbs}
      />

      <section className="section section--sand">
        <div className="container">
          <div className="grid grid--3">
            {guides.map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} className={`card card--accent ${styles.card}`}>
                <h2 style={{ fontSize: "var(--fs-h4)", marginBottom: "0.6rem" }}>{g.title}</h2>
                <p>{g.description}</p>
                <span className={styles.more}>
                  Read the guide
                  <Icon name="arrow-right" width={18} height={18} aria-hidden="true" />
                </span>
              </Link>
            ))}
            <Link href="/tub-or-shower" className={`card card--accent ${styles.card}`}>
              <h2 style={{ fontSize: "var(--fs-h4)", marginBottom: "0.6rem" }}>Walk-In Tub or Walk-In Shower?</h2>
              <p>
                A side-by-side comparison to help you choose between a warm
                soak and a quick, level-entry shower.
              </p>
              <span className={styles.more}>
                Compare them
                <Icon name="arrow-right" width={18} height={18} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}
