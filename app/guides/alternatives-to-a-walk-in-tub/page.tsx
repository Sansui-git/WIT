import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { tubChoosers, showerChoosers, fundingCheckedDate } from "@/lib/site";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("alternatives-to-a-walk-in-tub");

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function AlternativesGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro="A walk-in tub is not the only way to make bathing safer, and it is not always the best one. Here are six other choices, from the smallest change to the biggest, with what each one can and cannot do."
    >
      <p>
        Start by asking which part is hard. Is it stepping over the tub wall,
        standing while you wash, or getting down into the water and back up?
        Each choice below helps with a different part. An occupational
        therapist can watch how you move and tell you which would suit you.
      </p>

      <h2>1. A handheld shower and a non-slip floor</h2>
      <p>
        <strong>What it is.</strong> A shower head on a hose, often on a slide
        bar so the height can change. With it goes a non-slip mat or strips
        inside the tub, and a mat with a rubber backing outside it.
      </p>
      <p>
        <strong>Who it suits.</strong> Almost anyone, as a first step. A
        handheld shower lets you rinse while sitting down.
      </p>
      <p>
        <strong>Its limits.</strong> It does nothing about the height of the
        tub wall. If stepping in is the hard part, you will need more than
        this.
      </p>

      <h2>2. Grab bars</h2>
      <p>
        <strong>What they are.</strong> Sturdy bars fixed to the wall where
        you step in, inside the tub or shower, and beside the toilet. They
        must be screwed into solid backing in the wall.
      </p>
      <p>
        <strong>Who they suit.</strong> Someone who can still step over the
        tub wall but wants something solid to hold while doing it.
      </p>
      <p>
        <strong>Their limits.</strong> A bar gives you something to hold. It
        does not lower the step, and it will not lift you from the bottom of a
        tub. Suction-cup bars can let go without warning and should not be
        trusted with your weight. A towel bar is not a grab bar either.
      </p>

      <h2>3. A bath seat or transfer bench</h2>
      <p>
        <strong>What it is.</strong> A bath seat stands inside the tub so you
        can wash sitting down. A transfer bench is wider. Two of its legs
        stand inside the tub and two outside, so you sit down outside the tub
        and slide across.
      </p>
      <p>
        <strong>Who it suits.</strong> Someone who gets tired or unsteady
        standing, or who finds the step over the tub wall hard. It works best
        with a handheld shower.
      </p>
      <p>
        <strong>Its limits.</strong> You are having a seated shower, not a
        bath. With a transfer bench you still lift each leg over the tub wall.
        The bench also sits across the tub edge, so the curtain does not close
        neatly and some water can reach the floor.
      </p>

      <h2>4. A bath lift</h2>
      <p>
        <strong>What it is.</strong> A powered seat that sits in your own
        bathtub. You sit on it near the height of the tub edge. It lowers you
        into the water and raises you again at the push of a button.
      </p>
      <p>
        <strong>Who it suits.</strong> Someone who wants to keep a real bath,
        and whose trouble is getting down into the tub and back up.
      </p>
      <p>
        <strong>Its limits.</strong> You still have to swing your legs over
        the tub wall. The seat takes up room in the tub, and it has to be
        lifted out if someone else wants to bathe without it. Ask a home
        medical supply store or an occupational therapist to show you one
        before you buy.
      </p>

      <h2>5. A tub cut-out</h2>
      <p>
        <strong>What it is.</strong> A section of the tub wall is cut away and
        finished with a fitted insert. That leaves a low opening to step
        through. The tub stays where it is.
      </p>
      <p>
        <strong>Who it suits.</strong> Someone who is happy to shower, and
        whose only real problem is the high tub wall. It is a much smaller job
        than replacing the tub.
      </p>
      <p>
        <strong>Its limits.</strong> With an open cut-out, the tub can no
        longer be filled for a bath. There is still a step, only a lower one,
        and you still stand on the old tub floor. Ask the installer whether
        your tub can be cut and how the opening is sealed.
      </p>
      <p>
        Alberta&apos;s RAMP grant lists bathtub cut-outs by name, up to
        $1,000, for people who qualify. We checked this in {fundingCheckedDate}.
        Our <Link href="/guides/ramp-grant-bathroom-alberta">RAMP guide</Link>{" "}
        explains who can apply, and{" "}
        <Link href="/guides/walk-in-tub-or-tub-cut-out">
          walk-in tub or tub cut-out
        </Link>{" "}
        compares the two side by side.
      </p>

      <h2>6. A walk-in shower</h2>
      <p>
        <strong>What it is.</strong> The old tub comes out, and a{" "}
        <Link href="/walk-in-showers">walk-in shower</Link> with a low or
        level entry is built in the same space. Most have a seat, grab bars
          and a handheld shower.
      </p>
      <p>
        <strong>Who it suits.</strong> It is probably the better choice if:
      </p>
      <ul>
        {showerChoosers.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p>
        <strong>Its limits.</strong> There is no soak. It is also the biggest
        job on this list, and the bathroom is out of use while the work is
        done.
      </p>

      <h2>When a walk-in tub is still the better choice</h2>
      <p>
        None of the six gives you both things at once: a low step in, and a
        deep, warm soak sitting at chair height. A bath lift keeps the soak
        but not the low step. A cut-out or a shower gives the low step but not
        the soak. A walk-in tub is probably right if:
      </p>
      <ul>
        {tubChoosers.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p>
        A walk-in tub has drawbacks of its own.{" "}
        <Link href="/guides/is-a-walk-in-tub-worth-it">
          Is a walk-in tub worth it?
        </Link>{" "}
        covers them honestly.
      </p>

      <div className="guide-box">
        <p>
          <strong>Not sure which one fits?</strong> Our{" "}
          <Link href="/request-a-consultation">in-home visit</Link> is free.
          If a walk-in tub is not the right fit for you, we will say so. We
          take small jobs too, such as grab bars on their own.
        </p>
      </div>
    </GuideLayout>
  );
}
