import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { showerPriceLabel } from "@/lib/site";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("tub-to-shower-conversion");

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function ConversionGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro="A tub-to-shower conversion takes out your old bathtub and builds a walk-in shower in the same space. Here is what happens, and what you will be asked to choose."
    >
      <h2>What happens, in order</h2>
      <ol>
        <li>
          <strong>A visit to your home.</strong> We measure, look at the
          plumbing and the floor, and ask how you move and bathe now.
        </li>
        <li>
          <strong>A written quote.</strong> It covers the whole job, and tells
          you how long the bathroom should be out of use.
        </li>
        <li>
          <strong>The old tub comes out,</strong> along with the wall covering
          around it.
        </li>
        <li>
          <strong>The hidden work.</strong> The drain and taps are changed to
          suit a shower, and solid backing goes into the walls for grab bars.
          Any water damage behind the old tub shows up at this point. In an
          older home, the walls or floor may need to be tested for asbestos
          before they are disturbed.
        </li>
        <li>
          <strong>The shower goes in:</strong> the base, the walls, the taps,
          and the safety features.
        </li>
        <li>
          <strong>Cleanup and a walkthrough,</strong> so you know how
          everything works.
        </li>
      </ol>

      <h2>The choices you will make</h2>
      <h3>How you get in</h3>
      <p>
        A <strong>low-threshold</strong> shower has a small step. A{" "}
        <strong>curbless</strong> shower has none, which is best for a walker
        or wheelchair. Curbless takes more work on the floor, and not every
        floor allows it, so it is checked first.
      </p>
      <h3>Where you sit</h3>
      <p>
        A built-in bench is always there. A fold-down seat leaves more room
        for standing, or for a caregiver.
      </p>
      <h3>The walls</h3>
      <p>
        Smooth wall panels have no grout to scrub. Tile gives you more choice
        in looks and needs more upkeep.
      </p>
      <h3>A door, a curtain, or open</h3>
      <p>
        A curtain gives a caregiver the most room. Glass holds water in
        better, but check that the opening is wide enough for a walker.
      </p>

      <h2>What affects the price</h2>
      <ul>
        <li>The size of the space, and the kind of entry</li>
        <li>Moving the drain or changing old plumbing</li>
        <li>Repairs needed behind or under the old tub</li>
        <li>The wall finish, the glass, and the features you choose</li>
      </ul>
      <p>
        Our walk-in showers and conversions are {showerPriceLabel}. Your own
        price comes in writing after we have seen the room.
      </p>

      <h2>When to keep a tub</h2>
      <p>
        If a warm soak is what you would miss most, look at a{" "}
        <Link href="/walk-in-bathtubs">walk-in bathtub</Link> first. If this is
        the only tub in the house and you may sell soon, it is worth asking a
        local realtor what buyers in your area look for.
      </p>
      <p>
        Our <Link href="/tub-or-shower">tub or shower guide</Link> compares the
        two, and the <Link href="/walk-in-showers">walk-in showers</Link> page
        shows the options.
      </p>
    </GuideLayout>
  );
}
