import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { tubChoosers, showerChoosers } from "@/lib/site";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("is-a-walk-in-tub-worth-it");

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function WorthItGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro="For the right person, a walk-in tub is one of the best changes you can make to a home. For the wrong person, it is an expensive mistake. Here is how to tell which you are."
    >
      <h2>What a walk-in tub does well</h2>
      <ul>
        <li>
          <strong>It takes away the climb.</strong> You step through a door,
          over a low threshold, with no high tub wall to lift your leg over.
        </li>
        <li>
          <strong>You bathe sitting down.</strong> The seat is at chair
          height, so you are not lowering yourself to the floor of a tub or
          trying to get back up from it.
        </li>
        <li>
          <strong>It gives you back a real bath.</strong> Warm water up to
          your shoulders can ease sore joints and stiff muscles. For people
          who love a bath and have had to give it up, this is the reason to buy one.
        </li>
        <li>
          <strong>Safety is built in.</strong> Grab bars, a slip-resistant
          floor and seat, and controls that limit how hot the water can get.
        </li>
        <li>
          <strong>It can keep you independent.</strong> Many people can bathe
          on their own again, in private, on their own schedule.
        </li>
      </ul>

      <h2>The honest drawbacks</h2>
      <ul>
        <li>
          <strong>You wait inside while it fills and drains.</strong> The door
          has to be closed before the water goes in, and the water has to be
          gone before it opens. Most of our tubs drain in under 90
          seconds, and the fill time varies with the water pressure in your
          home. An optional heated seat keeps you warm.
        </li>
        <li>
          <strong>It uses more hot water.</strong> A walk-in tub is deeper
          than a regular bath. A small hot water tank may not fill it with
          warm water, and that should be checked before you buy.
        </li>
        <li>
          <strong>It costs more than a shower.</strong> The tub itself
          costs more, and there is more plumbing to do.
        </li>
        <li>
          <strong>You still need to step in and sit down.</strong> The step is
          low, but it is a step. If you use a wheelchair, or may soon, a
          walk-in tub is usually the wrong choice.
        </li>
        <li>
          <strong>It is slower than a shower.</strong> If you want to be in
          and out in ten minutes, you will find it frustrating.
        </li>
      </ul>

      <h2>A walk-in tub is probably right if</h2>
      <ul>
        {tubChoosers.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      <h2>A walk-in shower is probably better if</h2>
      <ul>
        {showerChoosers.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p>
        Our <Link href="/tub-or-shower">tub or shower guide</Link> compares
        the two side by side.
      </p>

      <h2>Think about five years from now</h2>
      <p>
        The best choice is the one that still works as your needs change. If
        your mobility is steady and you love a bath, a tub can serve you for
        many years. If your mobility is changing quickly, or a caregiver is
        likely to be helping with bathing, a{" "}
        <Link href="/walk-in-showers">walk-in shower</Link> with a level
        entry usually stays useful for longer.
      </p>

      <h2>Before you buy from anyone</h2>
      <ul>
        <li>Ask for the seat height and the step height, then compare them with a chair and a step you already use comfortably at home.</li>
        <li>Ask how long that model takes to fill and drain.</li>
        <li>Have your hot water tank checked against the size of the tub.</li>
        <li>Get the full installed price in writing, including removing the old tub.</li>
        <li>Take your time. A company that pushes you to sign on the first visit is not acting in your interest.</li>
      </ul>

      <div className="guide-box">
        <p>
          <strong>Our promise:</strong> if we visit and a walk-in tub is not
          the right fit for you, we will tell you so. Sometimes the right
          answer is a shower, and sometimes it is a couple of grab bars.
        </p>
      </div>

      <p>
        Wondering about the price? See{" "}
        <Link href="/guides/walk-in-tub-cost-edmonton">
          how much a walk-in tub costs in Edmonton
        </Link>
        .
      </p>
    </GuideLayout>
  );
}
