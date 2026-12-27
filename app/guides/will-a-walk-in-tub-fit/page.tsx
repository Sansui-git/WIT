import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("will-a-walk-in-tub-fit");

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function FitGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro="In many bathrooms, yes. Some walk-in tubs are made to go where a standard bathtub sits now. Here is what decides it, and what you can check yourself."
    >
      <h2>Start with the tub you have</h2>
      <p>
        Most standard bathtubs are about 60 inches (152 cm) long and 30 to 32
        inches (76 to 81 cm) wide. If yours is close to that, there is a good
        chance a walk-in tub can use the same space. Some models are shorter
        than a standard tub, and the gap is filled in to match.
      </p>

      <h2>What to measure</h2>
      <p>You only need a tape measure and someone to hold the other end.</p>
      <ul>
        <li>The length of your tub from wall to wall, and its width from the back
          wall to the outside edge</li>
        <li>The clear width of the bathroom doorway, with the door open</li>
        <li>The narrowest part of the hallway, and any tight corner</li>
        <li>The width of the stairs, if the bathroom is not on the main floor</li>
        <li>The space between the tub and the toilet or sink</li>
      </ul>
      <p>
        Photos of the room help too. These numbers give a first idea only. We
        measure everything ourselves before you order anything.
      </p>

      <h2>The things people forget</h2>
      <h3>Getting it into the room</h3>
      <p>
        A walk-in tub is taller than a regular tub. The space may be fine
        while the doorway is not. Sometimes the door or its trim can come off
        for the day.
      </p>
      <h3>Which way the tub door opens</h3>
      <p>
        A door that swings out needs clear floor in front of it. A door that
        swings in does not, but it takes up room inside the tub.
      </p>
      <h3>Your hot water tank</h3>
      <p>
        A walk-in tub usually holds more water than a regular bath. If the
        tank is small, the water can run cool before the tub is full. The
        tank&apos;s size is printed on its label.
      </p>
      <h3>The floor and the wiring</h3>
      <p>
        A full tub is heavy, so the floor should be looked at, most of all in
        an older home or upstairs. Jets and heated seats also need power.
      </p>
      <h3>You</h3>
      <p>
        The tub has to fit the person as well. Seat height, seat width, and
        the width of the tub door all matter. Try the seat height against a
        chair you find easy to get up from.
      </p>

      <h2>If it is a tight fit</h2>
      <ul>
        <li>A compact model may still work.</li>
        <li>
          A <Link href="/walk-in-showers">walk-in shower</Link> can often go
          where a walk-in tub cannot.
        </li>
        <li>Another bathroom in the house may be the better one to change.</li>
      </ul>
      <p>
        The sure way to know is a{" "}
        <Link href="/request-a-consultation">free in-home visit</Link>. If a
        walk-in tub will not work in your home, we will tell you.
      </p>
    </GuideLayout>
  );
}
