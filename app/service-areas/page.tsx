import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { siteConfig, serviceAreas, phoneLink, phoneDisplay } from "@/lib/site";
import { towns, townHref } from "@/lib/towns";
import Icon from "@/components/Icon";
import Picture from "@/components/Picture";
import PageHero from "@/components/PageHero";
import ConsultationCTA from "@/components/ConsultationCTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/structuredData";
import styles from "./areas.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Service Areas: Edmonton & Area",
  description:
    "Walk-in tubs and walk-in showers installed in Edmonton, St. Albert, Sherwood Park, Spruce Grove, Leduc, Camrose, and the communities around them.",
  path: "/service-areas",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Service Areas", href: "/service-areas" },
];

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Service areas"
        title={`Serving ${siteConfig.city} and surrounding communities`}
        intro="We install walk-in bathtubs and walk-in showers throughout the Edmonton area. If your community is on this list — or nearby — we would be glad to help."
        breadcrumbs={crumbs}
      />

      <section className="section section--cream">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Your community</span>
            <h2>Find your town</h2>
            <div className="rule" />
          </div>
          <div className="grid grid--3">
            {towns.map((t) => (
              <Link
                key={t.slug}
                href={`/service-areas/${t.slug}`}
                className={`card ${styles.townCard}`}
              >
                <h3>{t.name}</h3>
                <p>{t.intro}</p>
                <span className={styles.townMore}>
                  Walk-in tubs and showers in {t.name}
                  <Icon name="arrow-right" width={18} height={18} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Where we work</span>
            <h2>Communities we serve</h2>
            <div className="rule" />
          </div>
          <ul className={styles.areaGrid} aria-label="Service area communities">
            {serviceAreas.map((area) => {
              const href = townHref(area);
              return (
                <li key={area} className={styles.area}>
                  <Icon name="location" width={20} height={20} aria-hidden="true" />
                  {href ? <Link href={href}>{area}</Link> : area}
                </li>
              );
            })}
          </ul>

          <div className={styles.note}>
            <span className="icon-badge" aria-hidden="true">
              <Picture name="phone" />
            </span>
            <div>
              <h3>Don&apos;t see your community?</h3>
              <p>
                This list isn&apos;t exhaustive. We serve many communities across
                the greater {siteConfig.city} region. If you are nearby, please
                call us at <a href={phoneLink}>{phoneDisplay}</a> and we will let
                you know right away whether we can help.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCTA
        heading="Serving your community with care"
        text="Request a free in-home consultation, or call to confirm we cover your area."
      />
    </>
  );
}
