import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { projects, getProject, projectsInTown, projectDateLabel } from "@/lib/projects";
import { townHref } from "@/lib/towns";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
import ConsultationCTA from "@/components/ConsultationCTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, projectSchema } from "@/lib/structuredData";
import styles from "./project.module.css";

interface ProjectPageProps {
  params: { slug: string };
}

// One page per job in lib/projects.ts. Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/our-work/${project.slug}`,
  });
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Our Work", href: "/our-work" },
    { label: project.title, href: `/our-work/${project.slug}` },
  ];
  const townLink = townHref(project.town);
  const others = projectsInTown(project.town).filter((p) => p.slug !== project.slug).slice(0, 3);
  const kindLink =
    project.kind === "Walk-in bathtub" ? "/walk-in-bathtubs" : "/walk-in-showers";

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={projectSchema(project)} />
      <PageHero
        eyebrow={`${project.kind} · ${project.town}`}
        title={project.title}
        intro={project.summary}
        breadcrumbs={crumbs}
      />

      <section className="section section--sand">
        <div className="container">
          {/* Photos */}
          {project.before ? (
            <div className={styles.beforeAfter}>
              <figure className={styles.photo}>
                <Image
                  src={project.before}
                  alt={`Before: the bathroom in ${project.town} before the work`}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  className={styles.img}
                />
                <figcaption className={styles.tag}>Before</figcaption>
              </figure>
              <figure className={styles.photo}>
                <Image
                  src={project.after}
                  alt={`After: ${project.kind.toLowerCase()} installed in ${project.town}`}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  priority
                  className={styles.img}
                />
                <figcaption className={`${styles.tag} ${styles.tagAfter}`}>After</figcaption>
              </figure>
            </div>
          ) : (
            <figure className={`${styles.photo} ${styles.single}`}>
              <Image
                src={project.after}
                alt={`${project.kind} installed in ${project.town}`}
                fill
                sizes="(max-width: 1100px) 100vw, 1100px"
                priority
                className={styles.img}
              />
            </figure>
          )}

          <div className={`grid grid--2 ${styles.details}`}>
            <div className="prose">
              <h2 className={styles.h2}>The problem</h2>
              <p>{project.problem}</p>
              <h2>What we did</h2>
              <ul className="checklist">
                {project.work.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="card card--accent">
                <h3>About this job</h3>
                <dl className={styles.facts}>
                  <dt>Type</dt>
                  <dd>
                    <Link href={kindLink}>{project.kind}</Link>
                  </dd>
                  <dt>Where</dt>
                  <dd>{townLink ? <Link href={townLink}>{project.town}</Link> : project.town}</dd>
                  <dt>Finished</dt>
                  <dd>{projectDateLabel(project)}</dd>
                </dl>
              </div>
              {project.quote && (
                <figure className={`card ${styles.quote}`}>
                  <blockquote>&ldquo;{project.quote.text}&rdquo;</blockquote>
                  <figcaption>{project.quote.name}</figcaption>
                </figure>
              )}
            </div>
          </div>

          {project.morePhotos && project.morePhotos.length > 0 && (
            <div className={styles.more}>
              <h2 className={styles.moreTitle}>More photos from this job</h2>
              <div className="grid grid--3">
                {project.morePhotos.map((ph) => (
                  <figure key={ph.src} className={styles.photo}>
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      sizes="(max-width: 620px) 100vw, 33vw"
                      className={styles.img}
                    />
                  </figure>
                ))}
              </div>
            </div>
          )}

          <p className={styles.back}>
            <Link href="/our-work">
              <Icon name="arrow-right" width={18} height={18} aria-hidden="true" className={styles.backIcon} />
              All our work
            </Link>
          </p>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section--cream" aria-labelledby="more-work">
          <div className="container">
            <h2 id="more-work" className={styles.moreTitle}>
              More of our work in {project.town}
            </h2>
            <div className="grid grid--3">
              {others.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ConsultationCTA
        heading={`Thinking about something like this in ${project.town}?`}
        text="Book a free in-home visit. We will look at your bathroom, answer your questions, and give you a clear written quote."
      />
    </>
  );
}
