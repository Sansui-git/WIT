/**
 * =============================================================================
 *  OUR WORK — one page per finished job, at /our-work/<slug>
 * =============================================================================
 *  The list below is EMPTY on purpose. While it is empty, the "Our Work"
 *  pages do not exist: no link in the footer, nothing in the sitemap, and the
 *  address gives a "page not found". Add the first real job and everything
 *  appears by itself: the Our Work page, the job's own page, a "Recent work"
 *  strip on the home page, and the job on its town's page.
 *
 *  RULES
 *   - Real jobs only. Real photos only, taken at that job.
 *   - Ask the customer before using photos of their home. Never show a
 *     street address, a face, or anything personal without permission.
 *   - A customer's words go in `quote` only with their permission.
 *
 *  HOW TO ADD A JOB
 *   1. Put the photos in /public/images/projects, named for the job, e.g.
 *      sherwood-park-tub-2026-11-before.jpg and ...-after.jpg.
 *      Take before and after from the same spot if you can.
 *   2. Copy the example below into the list, and change the wording.
 *   3. `town` must match a name in lib/site.ts → serviceAreas exactly, so
 *      the job shows on that town's page.
 *
 *  EXAMPLE (not a real job; do not publish it)
 *
 *    {
 *      slug: "sherwood-park-walk-in-tub-2026-11",
 *      title: "Walk-in tub in a 1970s Sherwood Park bungalow",
 *      town: "Sherwood Park",
 *      date: "2026-11",
 *      kind: "Walk-in bathtub",
 *      summary:
 *        "A standard bathtub replaced with a walk-in tub in the same space.",
 *      problem:
 *        "The homeowner could no longer step over the wall of the old tub safely.",
 *      work: [
 *        "Removed the old bathtub and wall tile",
 *        "Installed a soaker walk-in tub with a handheld shower",
 *        "Added two grab bars and new wall panels",
 *      ],
 *      before: "/images/projects/sherwood-park-tub-2026-11-before.jpg",
 *      after: "/images/projects/sherwood-park-tub-2026-11-after.jpg",
 *      morePhotos: [
 *        { src: "/images/projects/sherwood-park-tub-2026-11-door.jpg", alt: "The tub door open, showing the low step in" },
 *      ],
 *      quote: { text: "Their own words here.", name: "First name, Sherwood Park" },
 *    },
 * =============================================================================
 */

export type ProjectKind =
  | "Walk-in bathtub"
  | "Walk-in shower"
  | "Tub-to-shower conversion"
  | "Bathroom safety upgrade";

export interface Project {
  /** URL part, e.g. "leduc-shower-2026-12" gives /our-work/leduc-shower-2026-12 */
  slug: string;
  title: string;
  /** Must match a name in serviceAreas (lib/site.ts). */
  town: string;
  /** When the job was finished, as YYYY-MM. */
  date: string;
  kind: ProjectKind;
  /** One sentence, shown on cards and to Google. */
  summary: string;
  /** What was hard or unsafe before. One or two sentences. */
  problem: string;
  /** What was done, as a short list. */
  work: string[];
  /** Photo taken before the work. Optional, but before-and-after is best. */
  before?: string;
  /** Photo of the finished job. Required. */
  after: string;
  morePhotos?: { src: string; alt: string }[];
  /** The customer's own words, with their permission. */
  quote?: { text: string; name: string };
}

export const projects: Project[] = [];

/** Newest first. */
export function sortedProjects(): Project[] {
  return [...projects].sort((a, b) => b.date.localeCompare(a.date));
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectsInTown(town: string): Project[] {
  return sortedProjects().filter((p) => p.town === town);
}

/** e.g. "November 2026" */
export function projectDateLabel(project: Project): string {
  return new Date(`${project.date}-15T12:00:00`).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
  });
}

/** True once at least one job has been added. */
export const hasProjects = projects.length > 0;
