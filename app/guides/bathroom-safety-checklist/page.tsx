import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("bathroom-safety-checklist");

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function SafetyChecklistPage() {
  return (
    <GuideLayout
      guide={guide}
      intro="The bathroom is small, hard, and wet, which makes a fall there more likely to hurt. Walk through this list in your own bathroom or a parent's. Most of the first half can be done this week."
    >
      <h2>Signs it is time to act</h2>
      <ul>
        <li>Holding onto the towel bar, the sink, or the shower door for balance</li>
        <li>Bathing less often than before, or avoiding the tub</li>
        <li>A slip or a near miss, even one that &ldquo;was nothing&rdquo;</li>
        <li>Needing help to get in or out of the tub</li>
        <li>Feeling nervous about bathing when nobody else is home</li>
      </ul>
      <p>
        A towel bar is not a grab bar. It is held by small screws and is not
        made to take a person&apos;s weight.
      </p>

      <h2>Quick fixes you can do this week</h2>
      <h3>The floor</h3>
      <ul>
        <li>Remove loose bath mats and rugs, or replace them with ones that have a rubber backing</li>
        <li>Put a non-slip mat or strips inside the tub or shower</li>
        <li>Wipe up water on the floor straight away</li>
        <li>Clear the floor of scales, baskets, and anything else to step around</li>
      </ul>
      <h3>The light</h3>
      <ul>
        <li>Put a night light in the bathroom and along the way from the bedroom</li>
        <li>Replace dim bulbs with brighter ones</li>
        <li>Make sure the light switch can be reached from the doorway</li>
      </ul>
      <h3>The water</h3>
      <ul>
        <li>
          Check how hot the tap water gets. Many safety organizations
          recommend that hot tap water be no hotter than 49&deg;C, because
          hotter water can scald in seconds. A plumber can fit a mixing
          valve at the tank or the tap. Do not simply turn the tank down
        </li>
        <li>Always test the water with a hand before getting in</li>
      </ul>
      <h3>Within reach</h3>
      <ul>
        <li>Move soap, shampoo, and towels to where they can be reached without bending or stretching</li>
        <li>Keep a phone or a call button within reach while bathing</li>
        <li>Make sure the door can be unlocked from the outside in an emergency</li>
      </ul>

      <h2>Small installations that make a big difference</h2>
      <ul>
        <li>
          <strong>Grab bars</strong> at the tub or shower entry, inside it,
          and beside the toilet. They must be screwed into solid backing in
          the wall. Suction-cup bars can let go without warning and should
          not be trusted with your weight
        </li>
        <li>
          <strong>A shower seat or bath bench</strong>, so bathing can be done
          sitting down
        </li>
        <li>
          <strong>A handheld shower</strong> on a slide bar, which can be used
          from the seat
        </li>
        <li>
          <strong>A raised toilet seat</strong> or a taller toilet, to make
          sitting down and standing up easier
        </li>
        <li>
          <strong>Lever taps</strong> in place of round knobs, which are hard
          to turn with stiff hands
        </li>
      </ul>

      <h2>When the tub itself is the problem</h2>
      <p>
        If stepping over the tub wall is the hard part, mats and bars only go
        so far. That is the point to look at changing the tub:
      </p>
      <ul>
        <li>
          A <Link href="/walk-in-showers">walk-in shower</Link> has a low or
          level entry, and works with a walker, a wheelchair, or a caregiver
        </li>
        <li>
          A <Link href="/walk-in-bathtubs">walk-in bathtub</Link> has a door
          and a seat, for people who want to keep a warm soak
        </li>
      </ul>
      <p>
        Not sure which? Our <Link href="/tub-or-shower">tub or shower guide</Link>{" "}
        compares them, and{" "}
        <Link href="/guides/is-a-walk-in-tub-worth-it">
          is a walk-in tub worth it?
        </Link>{" "}
        covers the drawbacks honestly.
      </p>

      <h2>Help paying for it</h2>
      <p>
        Alberta and federal programs can help with the cost of making a
        bathroom safer, including a provincial loan with no monthly payments
        and a federal tax credit. Our{" "}
        <Link href="/financing">financing and funding</Link> page explains
        who qualifies.
      </p>

      <div className="guide-box">
        <p>
          <strong>Would a second pair of eyes help?</strong> Our in-home visit
          is free. We look at the bathroom, point out what we see, and tell
          you plainly what we would change, whether or not it is something we
          sell.
        </p>
      </div>
    </GuideLayout>
  );
}
