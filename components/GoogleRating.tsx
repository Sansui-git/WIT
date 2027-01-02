import { siteConfig } from "@/lib/site";
import Icon from "./Icon";
import styles from "./GoogleRating.module.css";

/**
 * Our real Google rating, with a link to read the reviews on Google.
 *
 * The numbers come from lib/site.ts → siteConfig.google. They are typed in by
 * hand, so update them there when the rating or the number of reviews changes.
 * We link to the reviews instead of copying them: the words belong to the
 * customers who wrote them.
 */
export default function GoogleRating({ align = "center" }: { align?: "center" | "left" }) {
  const g = siteConfig.google;
  return (
    <div className={`${styles.wrap} ${align === "left" ? styles.left : ""}`}>
      <a
        href={g.profileUrl}
        className={styles.badge}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Rated ${g.rating} out of 5 on Google from ${g.reviewCount} reviews. Read our reviews on Google (opens in a new tab).`}
      >
        <span className={styles.stars} aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Icon key={i} name="star-review" width={22} height={22} />
          ))}
        </span>
        <span className={styles.text}>
          <strong>{g.rating} out of 5</strong> on Google
          <span className={styles.count}> from {g.reviewCount} reviews</span>
        </span>
        <span className={styles.link}>
          Read our reviews
          <Icon name="arrow-right" width={18} height={18} aria-hidden="true" />
        </span>
      </a>
      <p className={styles.note}>
        Reviews are listed on Google under our company name,{" "}
        {siteConfig.parentBrand}. Checked {g.checked}.
      </p>
    </div>
  );
}
