import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { showerPriceLabel } from "@/lib/site";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("curbless-or-low-threshold-shower");

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function ShowerEntryGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro="Choose a curbless shower if you use a wheelchair or walker, or expect to. Choose a low-threshold shower if you can manage one small step and want a simpler job. Here is what separates them."
    >
      <h2>What each one is</h2>
      <p>
        <strong>A curbless shower</strong> has no step at all. The bathroom
        floor runs level into the shower, and the shower floor slopes gently
        to the drain. It is also called a roll-in or zero-threshold shower.
      </p>
      <p>
        <strong>A low-threshold shower</strong> has a small edge to step over.
        The edge helps hold the water in.
      </p>

      <h2>How they compare</h2>
      <h3>Getting in</h3>
      <p>
        With a curbless shower there is nothing to lift your feet over, and a
        walker, wheelchair or shower chair can go straight in. With a
        low-threshold shower you lift each foot a little. A wheelchair or a
        shower chair on wheels will not roll over that edge easily.
      </p>
      <h3>Your floor</h3>
      <p>
        This often decides it. A curbless shower needs room below the floor
        for the slope and the drain. The direction of the floor joists, a
        concrete slab, or a drain in the wrong place can make it a bigger job,
        and sometimes it is not practical. A low-threshold base usually sits
        on top of the floor you have.
      </p>
      <h3>Keeping the water in</h3>
      <p>
        With no edge, a curbless shower relies on the slope, the drain, and a
        good curtain or screen. The floor just outside also needs to be
        waterproofed. A low edge does part of that work for you.
      </p>
      <h3>Room for a helper</h3>
      <p>
        Both can be built with a wide opening. A level floor makes it easier
        for a caregiver to step in and out while keeping hold of someone.
      </p>
      <h3>The cost</h3>
      <p>
        Curbless usually costs more, because of the extra work on the floor.
        Our walk-in showers are {showerPriceLabel}, and your own price comes
        in writing.
      </p>

      <h2>A curbless shower may suit you if</h2>
      <ul>
        <li>You use a wheelchair, or a walker indoors</li>
        <li>You catch your toes or shuffle when you walk</li>
        <li>Your condition is likely to change how you move</li>
        <li>Someone helps you bathe</li>
      </ul>

      <h2>A low-threshold shower may suit you if</h2>
      <ul>
        <li>You can lift each foot over a small edge while holding a bar</li>
        <li>Your floor makes curbless difficult or costly</li>
        <li>You are replacing a bathtub and want the simpler job</li>
      </ul>

      <h2>What both should have</h2>
      <ul>
        <li>Grab bars screwed into solid backing</li>
        <li>A slip-resistant floor</li>
        <li>A seat, built in or folding</li>
        <li>A handheld shower you can reach while sitting</li>
        <li>Taps you can turn on before the water reaches you</li>
      </ul>

      <h2>If a grant is paying</h2>
      <p>
        Alberta&apos;s RAMP grant covers walk-in and wheel-in showers for
        people who qualify, and it has rules about the size inside. Read our{" "}
        <Link href="/guides/ramp-grant-bathroom-alberta">RAMP guide</Link>{" "}
        before you choose a base.
      </p>

      <div className="guide-box">
        <p>
          <strong>Want your floor checked?</strong> We look at it during the
          free <Link href="/request-a-consultation">in-home visit</Link> and
          tell you which entry it allows. You can also read{" "}
          <Link href="/guides/tub-to-shower-conversion">
            what happens in a tub-to-shower conversion
          </Link>
          .
        </p>
      </div>
    </GuideLayout>
  );
}
