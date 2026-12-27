import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("helping-a-parent-bathe-safely");

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function ParentGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro="If you worry each time your mom or dad takes a bath, this is for you. Here is what to look for, how to talk about it, and what to try first."
    >
      <h2>Signs that bathing has become hard</h2>
      <ul>
        <li>They bathe less often, or say they had one when they did not</li>
        <li>They hold the towel bar, the taps or the sink to steady themselves</li>
        <li>They wait until someone is home before they bathe</li>
        
        <li>They wash at the sink instead</li>
      </ul>
      <p>
        One of these alone may mean nothing. Bruises they cannot explain,
        dizziness, a recent fall, or a sudden change are reasons to talk to
        their doctor soon.
      </p>

      <h2>How to bring it up</h2>
      <p>
        Bathing is private, and most people do not want to be told they need
        help. A few things make the talk easier:
      </p>
      <ul>
        <li>
          Ask before you suggest. &ldquo;How is the tub these days?&rdquo; goes
          further than &ldquo;You need a new bathroom.&rdquo;
        </li>
        <li>Talk about staying in their own home, not about falling.</li>
        <li>Pick a quiet time, not right after a scare.</li>
        <li>Let them choose. It is their bathroom.</li>
        <li>Expect to have the talk more than once.</li>
      </ul>

      <h2>Small changes to try first</h2>
      <ul>
        <li>A non-slip mat inside the tub, and a dry mat that grips outside it</li>
        <li>
          Grab bars fixed to solid backing in the wall. A towel bar is not made
          to hold a person.
        </li>
        <li>A bath seat or transfer bench with a handheld shower</li>
        <li>A night light, and a clear path from the bedroom</li>
        <li>A phone or call button they can reach from the floor</li>
      </ul>
      <p>
        An occupational therapist can watch how your parent moves and suggest
        what suits them. Our{" "}
        <Link href="/guides/bathroom-safety-checklist">
          bathroom safety checklist
        </Link>{" "}
        takes you through the whole room.
      </p>

      <h2>When it is time to change the bathroom</h2>
      <p>
        If stepping over the tub wall is the hard part, a mat will not fix it.
        There are two main choices:
      </p>
      <ul>
        <li>
          <strong>
            A <Link href="/walk-in-showers">walk-in shower</Link>
          </strong>{" "}
          has a low step or none, and gives a helper more room. With no step
          at all, it can work with a walker or wheelchair.
        </li>
        <li>
          <strong>
            A <Link href="/walk-in-bathtubs">walk-in tub</Link>
          </strong>{" "}
          has a door and a seat. It suits someone who loves a warm soak and can
          sit in the tub while it fills and drains.
        </li>
      </ul>
      <p>
        If your parent has memory loss, think carefully about a walk-in tub.
        They have to stay seated until the water has drained before the door
        can open. A shower is often simpler.
      </p>

      <h2>Paying for it</h2>
      <p>
        There is a provincial loan, a provincial grant and a federal tax
        credit. In some cases a son or daughter may be able to claim the{" "}
        <Link href="/guides/home-accessibility-tax-credit">tax credit</Link>.
        The <Link href="/financing">financing page</Link> has them all.
      </p>

      <h2>If you live far away</h2>
      <p>
        You can still be part of it. Tell us when you{" "}
        <Link href="/request-a-consultation">ask for a visit</Link>, and we
        will find a time when you can join by phone.
      </p>
    </GuideLayout>
  );
}
