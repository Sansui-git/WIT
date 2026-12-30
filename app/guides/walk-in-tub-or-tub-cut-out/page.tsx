import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { pricing, fundingCheckedDate } from "@/lib/site";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("walk-in-tub-or-tub-cut-out");

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function TubOrCutOutGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro="Choose a walk-in tub if you want to sit and soak. Choose a tub cut-out if you are happy to shower and only the high tub wall is in your way. Here is how the two compare."
    >
      <h2>What each one is</h2>
      <p>
        <strong>A walk-in tub</strong> replaces your bathtub. It has a
        watertight door, a low step in, and a built-in seat. You close the
        door, then fill the tub.
      </p>
      <p>
        <strong>A tub cut-out</strong> keeps your bathtub. A section of the
        tub wall is cut away and the opening is finished with a fitted insert,
        so there is a lower place to step through.
      </p>

      <h2>How they compare</h2>
      <h3>The step</h3>
      <p>
        Both lower it, and neither takes it away. How low a cut-out can go
        depends on the shape of your tub. Ask for the finished height in
        inches, for either one, and try lifting your foot that high at home.
      </p>
      <h3>Sitting down</h3>
      <p>
        A walk-in tub has a seat at about chair height. A cut-out does not
        come with one, so you stand on the old tub floor or add a bath seat.
      </p>
      <h3>Having a bath</h3>
      <p>
        A walk-in tub is made for a deep, warm soak. With an open cut-out the
        tub cannot be filled. Some cut-outs have a cap or a small door meant
        to close the gap again. If a bath matters to you, ask to see it hold
        water.
      </p>
      <h3>The work in your bathroom</h3>
      <p>
        A cut-out is a much smaller job, because the tub, the walls and the
        plumbing stay where they are. A walk-in tub means taking out the old
        tub, fitting the new one, and connecting the water and drain.
      </p>
      <h3>The cost</h3>
      <p>
        A cut-out costs much less. Our complete walk-in tub projects start
        from {pricing.startingPrice}, installed. Our{" "}
        <Link href="/guides/walk-in-tub-cost-edmonton">cost guide</Link>{" "}
        explains what moves that price.
      </p>
      <h3>Help paying for it</h3>
      <p>
        Alberta&apos;s RAMP grant lists tub cut-outs by name, up to $1,000,
        for people who qualify. Walk-in tubs are not on that list. The SHARP
        loan does name walk-in tubs. We checked both in {fundingCheckedDate}.
        See the <Link href="/guides/ramp-grant-bathroom-alberta">RAMP guide</Link>{" "}
        and the{" "}
        <Link href="/guides/sharp-loan-walk-in-tub-alberta">SHARP guide</Link>.
      </p>

      <h2>A cut-out may suit you if</h2>
      <ul>
        <li>You shower standing up, or on a bath seat, and feel steady</li>
        <li>The height of the tub wall is the only real problem</li>
        <li>You want the smallest job and the lowest cost</li>
        <li>You need something now, before a bigger change later</li>
      </ul>

      <h2>A walk-in tub may suit you if</h2>
      <ul>
        <li>You miss a warm bath, or sore joints feel better after one</li>
        <li>You want to sit down the whole time</li>
        <li>You can step over a low threshold and turn to sit</li>
        <li>You do not mind sitting inside while it fills and drains</li>
      </ul>

      <h2>When neither one is right</h2>
      <p>
        If you use a wheelchair, or cannot lift your feet safely, any step is
        a problem. Look at a{" "}
        <Link href="/guides/curbless-or-low-threshold-shower">
          curbless shower
        </Link>{" "}
        first. An occupational therapist can watch how you move and advise
        you.
      </p>

      <h2>Before you cut a tub</h2>
      <ul>
        <li>
          Ask whether your tub can be cut. It depends on what it is made of
          and its shape.
        </li>
        <li>Ask how the opening is sealed, and what happens if it leaks.</li>
        <li>
          Ask what it would take to put the tub back, in case you sell the
          house.
        </li>
        <li>If you rent, get the owner&apos;s permission in writing.</li>
      </ul>

      <div className="guide-box">
        <p>
          <strong>Still deciding?</strong> Our{" "}
          <Link href="/request-a-consultation">in-home visit</Link> is free.
          If a walk-in tub is not the right fit for you, we will say so.
        </p>
      </div>
    </GuideLayout>
  );
}
