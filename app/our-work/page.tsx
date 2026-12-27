import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { sortedProjects, hasProjects } from "@/lib/projects";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
import GoogleRating from "@/components/GoogleRating";
import ConsultationCTA from "@/components/ConsultationCTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/structuredData";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Walk-In Tub & Shower Installations",
  description:
    "Real walk-in tub and walk-in shower installations in Edmonton-area homes, with before and after photos and what was done on each job.",
  path: "/our-work",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/our-work" },
];

export default function OurWorkPage() {
  // No jobs added yet (lib/projects.ts): this page does not exist.
  if (!hasProjects) notFound();

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Our work"
        title="Real bathrooms, before and after"
        intro="These are our own installations in homes around the Edmonton area. Every photo was taken on the job."
        breadcrumbs={crumbs}
      />

      <section className="section section--sand">
        <div className="container">
          <div className="grid grid--3">
            {sortedProjects().map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <div className="mt-3">
            <GoogleRating />
          </div>
        </div>
      </section>

      <ConsultationCTA
        heading="Wondering what yours could look like?"
        text="Book a free in-home visit. We will look at your bathroom, show you what is possible, and leave you with a clear written quote."
      />
    </>
  );
}
