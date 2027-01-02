/**
 * =============================================================================
 *  GUIDES — plain-language articles at /guides/<slug>
 * =============================================================================
 *  This list drives the Guides page, the sitemap and the links between
 *  guides. The wording of each guide lives in its own file under app/guides.
 *
 *  Same rule as the rest of the site: only say what is true. No invented
 *  numbers, studies or price ranges. When prices or programs change, update
 *  lib/site.ts (the guides read their numbers from there) and the "updated"
 *  date below.
 * =============================================================================
 */

export interface Guide {
  slug: string;
  /** Page title and main heading. */
  title: string;
  /** Short text for Google's result snippet and the Guides page card. */
  description: string;
  /** First published, as YYYY-MM-DD. */
  published: string;
  /** Last real update, as YYYY-MM-DD. */
  updated: string;
}

export const guides: Guide[] = [
  {
    slug: "walk-in-tub-cost-edmonton",
    title: "Walk-In Tub Cost in Edmonton: What Changes the Price",
    description:
      "What decides the price of a walk-in tub in the Edmonton area, what a full quote should cover, and the Alberta and federal programs that can help you pay for it.",
    published: "2026-12-27",
    updated: "2027-01-01",
  },
  {
    slug: "is-a-walk-in-tub-worth-it",
    title: "Is a Walk-In Tub Worth It? Honest Pros and Cons",
    description:
      "The real advantages and drawbacks of a walk-in tub, who it suits, who is better off with a walk-in shower, and the questions to ask before you buy.",
    published: "2026-12-27",
    updated: "2026-12-27",
  },
  {
    slug: "bathroom-safety-checklist",
    title: "Bathroom Safety Checklist for Seniors",
    description:
      "A room-by-room checklist for making a parent's bathroom safer: quick fixes you can do this week, and the bigger changes worth planning for.",
    published: "2026-12-27",
    updated: "2026-12-27",
  },
  {
    slug: "sharp-loan-walk-in-tub-alberta",
    title: "How to Use Alberta's SHARP Loan for a Walk-In Tub",
    description:
      "Who qualifies for Alberta's SHARP loan, what it covers, and how to apply for it step by step to pay for a walk-in tub or a safer bathroom.",
    published: "2026-12-27",
    updated: "2026-12-27",
  },
  {
    slug: "tub-to-shower-conversion",
    title: "Tub-to-Shower Conversion: What to Expect",
    description:
      "What happens when a bathtub is replaced with a walk-in shower: the steps, the choices to make, what affects the price, and when to keep the tub.",
    published: "2026-12-27",
    updated: "2026-12-27",
  },
  {
    slug: "will-a-walk-in-tub-fit",
    title: "Will a Walk-In Tub Fit in My Bathroom?",
    description:
      "How to check whether a walk-in tub will fit: what to measure, the doorway and stairs, your hot water tank, and what to do if space is tight.",
    published: "2026-12-27",
    updated: "2026-12-27",
  },
  {
    slug: "ramp-grant-bathroom-alberta",
    title: "Alberta's RAMP Grant for a Safer Bathroom",
    description:
      "How Alberta's RAMP grant can help pay for a walk-in shower or grab bars: who qualifies, income limits, what is covered, and what your quotes must show.",
    published: "2026-12-27",
    updated: "2026-12-27",
  },
  {
    slug: "home-accessibility-tax-credit",
    title: "The Home Accessibility Tax Credit, Explained",
    description:
      "How the federal Home Accessibility Tax Credit works for a walk-in tub or shower: who can claim, what it is worth, and the receipts to keep.",
    published: "2026-12-27",
    updated: "2027-01-01",
  },
  {
    slug: "helping-a-parent-bathe-safely",
    title: "How to Help a Parent Bathe Safely at Home",
    description:
      "Practical help for families: signs that bathing has become hard, how to bring it up kindly, small changes to try first, and when to change the bathroom.",
    published: "2026-12-27",
    updated: "2026-12-27",
  },
  {
    slug: "questions-to-ask-walk-in-tub-installer",
    title: "12 Questions to Ask a Walk-In Tub Installer",
    description:
      "Twelve questions to ask any walk-in tub company before you sign: who does the work, what the quote includes, warranties, deposits, and the warning signs.",
    published: "2026-12-28",
    updated: "2026-12-28",
  },
  {
    slug: "alternatives-to-a-walk-in-tub",
    title: "Six Alternatives to a Walk-In Tub",
    description:
      "Six other ways to make bathing safer, from grab bars to a walk-in shower: what each one is, who it suits, its limits, and when a walk-in tub is still better.",
    published: "2026-12-28",
    updated: "2026-12-28",
  },
  {
    slug: "walk-in-tub-or-tub-cut-out",
    title: "Walk-In Tub or Tub Cut-Out: Which Is Right?",
    description:
      "A new walk-in tub or a step cut into the tub you have? A plain comparison of the step, the soak, the work, the cost and the help available in Alberta.",
    published: "2026-12-30",
    updated: "2026-12-30",
  },
  {
    slug: "curbless-or-low-threshold-shower",
    title: "Curbless or Low-Threshold Shower?",
    description:
      "The difference between a level-entry shower and one with a small step: who each one suits, what your floor allows, keeping water in, and how to decide.",
    published: "2026-12-30",
    updated: "2026-12-30",
  },
];

export function getGuide(slug: string): Guide {
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) throw new Error(`Unknown guide: ${slug}`);
  return guide;
}

/** e.g. "December 2026" */
export function guideUpdatedLabel(guide: Guide): string {
  return new Date(`${guide.updated}T12:00:00`).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
  });
}
