import Link from "next/link";
import { getGuide } from "@/lib/guides";
import Icon from "./Icon";
import styles from "./GuideLayout.module.css";

interface RelatedGuidesProps {
  /** Guide slugs from lib/guides.ts, in the order to show them. */
  slugs: string[];
  heading?: string;
}

/** A strip of guide cards for the main pages, so readers and Google find them. */
export default function RelatedGuides({
  slugs,
  heading = "Helpful guides",
}: RelatedGuidesProps) {
  return (
    <section className="section section--cream" aria-labelledby="related-guides">
      <div className="container">
        <h2 id="related-guides" className={styles.moreTitle}>
          {heading}
        </h2>
        <div className={`grid ${slugs.length % 3 === 0 ? "grid--3" : "grid--2"}`}>
          {slugs.map((slug) => {
            const g = getGuide(slug);
            return (
              <Link key={slug} href={`/guides/${slug}`} className={`card ${styles.card}`}>
                <h3>{g.title}</h3>
                <p>{g.description}</p>
                <span className={styles.more}>
                  Read the guide
                  <Icon name="arrow-right" width={18} height={18} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
        <div className="text-center mt-3">
          <Link href="/guides" className="btn btn--outline">
            See all guides
          </Link>
        </div>
      </div>
    </section>
  );
}
