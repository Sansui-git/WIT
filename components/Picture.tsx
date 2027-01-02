import { aliases, type IconName } from "@/components/Icon";

interface PictureProps {
  name: IconName;
  className?: string;
}

/**
 * Small full-colour feature picture, used beside headings on cards.
 * Decorative: the heading next to it always says the same thing in words.
 * The drawings live in /public/pictures and come from scripts/make-pictures.mjs.
 * Plain line icons (phone, arrows, ticks) stay in Icon.
 */
export default function Picture({ name, className }: PictureProps) {
  const file = name in aliases ? aliases[name as keyof typeof aliases] : name;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny SVG, nothing to optimise
    <img src={`/pictures/${file}.svg`} alt="" width={80} height={80} loading="lazy" decoding="async" className={className} />
  );
}
