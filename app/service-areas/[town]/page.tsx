import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import {
  siteConfig,
  pricing,
  fundingCheckedDate,
  phoneLink,
  phoneDisplay,
} from "@/lib/site";
import { towns, getTown, townHref } from "@/lib/towns";
import { projectsInTown } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import ConsultationCTA from "@/components/ConsultationCTA";
import GoogleRating from "@/components/GoogleRating";
import JsonLd from "@/components/JsonLd";
import {
  breadcrumbSchema,
  townServiceSchema,
  townFaqSchema,
} from "@/lib/structuredData";
import styles from "./town.module.css";

interface TownPageProps {
  params: { town: string };
}

// Build one page per town in lib/towns.ts. Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return towns.map((t) => ({ town: t.slug }));
}

export function generateMetadata({ params }: TownPageProps): Metadata {
  const town = getTown(params.town);
  if (!town) return {};
  return pageMetadata({
    title: `Walk-In Tubs & Showers in ${town.name}`,
    description: town.metaDescription,
    path: `/service-areas/${town.slug}`,
  });
}

export default function TownPage({ params }: TownPageProps) {
  const town = getTown(params.town);
  if (!town) notFound();

  const localWork = projectsInTown(town.name).slice(0, 3);

  const showerPriceText = pricing.showerStartingPrice
    ? `Installed from ${pricing.showerStartingPrice}`
    : "Price given after a free in-home visit";

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Service Areas", href: "/service-areas" },
    { label: town.name, href: `/service-areas/${town.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={townServiceSchema(town)} />
      <JsonLd data={townFaqSchema(town)} />

      <PageHero
        eyebrow={`${town.name}, ${siteConfig.region}`}
        title={`Walk-in tubs and walk-in showers in ${town.name}`}
        intro={town.intro}
        breadcrumbs={crumbs}
      />

      {/* About the town + what we do there */}
      <section className="section section--sand">
        <div className="container">
          <div className="grid grid--2">
            <div className="prose">
              <h2 className={styles.h2}>Safer bathing, close to home</h2>
              {town.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="btn-row mt-2">
                <Link href="/request-a-consultation" className="btn btn--primary">
                  Request a free consultation
                </Link>
                <a href={phoneLink} className="btn btn--outline">
                  <Icon name="phone" width={20} height={20} />
                  Call {phoneDisplay}
                </a>
              </div>
            </div>
            <div className="card card--accent">
              <h3>What we do in {town.name}</h3>
              <ul className="checklist mt-1">
                <li>Walk-in bathtubs, supplied and installed</li>
                <li>Walk-in showers with a low or level entry</li>
                <li>Tub-to-shower conversions</li>
                <li>Grab bars, shower seats, and handheld showers</li>
                <li>Free in-home consultation and a written quote</li>
                <li>Help with Alberta and federal funding programs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Tubs and showers */}
      <section className="section section--cream">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">Choose what fits</span>
            <h2>Choosing between a tub and a shower</h2>
            <div className="rule" />
          </div>
          <div className="grid grid--3">
            <div className="card">
              <span className="icon-badge" aria-hidden="true">
                <Icon name="walk-in-tub" />
              </span>
              <h3>Walk-in bathtubs</h3>
              <p>
                A watertight door, a low step in, and a built-in seat, so you
                can enjoy a warm soak without climbing over a tub wall.
              </p>
              <p className={styles.price}>
                Installed from {pricing.startingPrice}
              </p>
              <Link href="/walk-in-bathtubs" className={styles.more}>
                See walk-in tubs
                <Icon name="arrow-right" width={18} height={18} />
              </Link>
            </div>
            <div className="card">
              <span className="icon-badge" aria-hidden="true">
                <Icon name="walk-in-shower" />
              </span>
              <h3>Walk-in showers</h3>
              <p>
                A low or level entry with a seat, grab bars, and a handheld
                shower. Often built where your bathtub is now.
              </p>
              <p className={styles.price}>
                {showerPriceText}
              </p>
              <Link href="/walk-in-showers" className={styles.more}>
                See walk-in showers
                <Icon name="arrow-right" width={18} height={18} />
              </Link>
            </div>
            <div className="card">
              <span className="icon-badge" aria-hidden="true">
                <Icon name="tub-to-shower" />
              </span>
              <h3>Not sure which?</h3>
              <p>
                A tub is lovely for a soak. A shower is often better with a
                walker, a wheelchair, or a caregiver. Our short guide compares
                them.
              </p>
              <Link href="/tub-or-shower" className={styles.more}>
                Compare tubs and showers
                <Icon name="arrow-right" width={18} height={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Local homes */}
      <section className="section section--band">
        <div className="container">
          <div className="grid grid--2">
            <div className="prose">
              <span className="eyebrow">Local homes</span>
              <h2 className={styles.h2}>{town.homesHeading}</h2>
              {town.homes.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div>
              <div className={`card ${styles.visitCard}`}>
                <span className="icon-badge" aria-hidden="true">
                  <Icon name="free-assessment" />
                </span>
                <div>
                  <h3>Your free in-home visit</h3>
                  <p>{town.visit}</p>
                  <p className="mt-1">
                    We look at your bathroom, measure, answer your questions,
                    and give you a written quote. There is no obligation.
                  </p>
                  <Link href="/installation-process" className={styles.more}>
                    How installation works
                    <Icon name="arrow-right" width={18} height={18} />
                  </Link>
                </div>
              </div>

              <h3 className={styles.listTitle}>
                Areas we visit in and around {town.name}
              </h3>
              <ul className={styles.chips}>
                {town.neighbourhoods.map((n) => (
                  <li key={n}>
                    <Icon name="location" width={16} height={16} aria-hidden="true" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our own jobs in this town. Shows once a job is added in lib/projects.ts. */}
      {localWork.length > 0 && (
        <section className="section section--sand" aria-labelledby="town-work">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Our work</span>
              <h2 id="town-work">Recent installations in {town.name}</h2>
              <div className="rule" />
            </div>
            <div className="grid grid--3">
              {localWork.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
            <div className="text-center mt-3">
              <Link href="/our-work" className="btn btn--outline">
                See all our work
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Funding: one short band. The full detail lives on /financing. */}
      <section className="section section--cream" aria-labelledby="town-funding">
        <div className="container container--narrow text-center">
          <span className="eyebrow">Help with the cost</span>
          <h2 id="town-funding">Funding open to {town.name} homeowners</h2>
          <div className="rule" style={{ marginInline: "auto" }} />
          <p className="lead mt-1">
            Alberta&apos;s SHARP loan, the federal Home Accessibility Tax
            Credit, and the RAMP grant are provincial and federal programs, so
            they apply in {town.name} as they do anywhere in Alberta. Each has
            its own rules about who qualifies. We last checked them in{" "}
            {fundingCheckedDate}.
          </p>
          <div className="btn-row mt-2" style={{ justifyContent: "center" }}>
            <Link href="/financing" className="btn btn--navy">
              See financing and funding details
            </Link>
          </div>
        </div>
      </section>

      {/* Local questions */}
      <section className="section section--sand" aria-labelledby="town-faq">
        <div className="container container--narrow">
          <div className="section-head section-head--center">
            <h2 id="town-faq">Questions we hear in {town.name}</h2>
            <div className="rule" />
          </div>
          <FaqAccordion items={town.faqs} />
          <div className="mt-3">
            <GoogleRating />
          </div>
          <p className="text-center mt-2">
            More answers on our <Link href="/faq">frequently asked questions</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* Nearby */}
      <section className="section section--band" aria-labelledby="town-nearby">
        <div className="container">
          <h2 id="town-nearby" className={styles.nearbyTitle}>
            Also serving near {town.name}
          </h2>
          <ul className={styles.chips}>
            {town.nearby.map((n) => {
              const href = townHref(n);
              return (
                <li key={n}>
                  <Icon name="location" width={16} height={16} aria-hidden="true" />
                  {href ? <Link href={href}>{n}</Link> : n}
                </li>
              );
            })}
            <li>
              <Link href="/service-areas">All service areas</Link>
            </li>
          </ul>
        </div>
      </section>

      <ConsultationCTA
        heading={`Book your free in-home visit in ${town.name}`}
        text="We will come to your home, look at your bathroom, answer your questions, and give you a clear written quote. No pressure, no obligation."
      />
    </>
  );
}
