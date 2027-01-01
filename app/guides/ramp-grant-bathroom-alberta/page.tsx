import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { fundingCheckedDate } from "@/lib/site";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("ramp-grant-bathroom-alberta");
const RAMP_URL = "https://www.alberta.ca/residential-access-modification-program";

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function RampGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro="RAMP is an Alberta grant for people with lower incomes who have trouble getting around at home. A grant is not a loan, so you do not pay it back."
    >
      <div className="guide-box">
        <p>
          <strong>This is a government program, not ours.</strong> We checked
          these details in {fundingCheckedDate} against the{" "}
          <a href={RAMP_URL} target="_blank" rel="noopener noreferrer">
            official RAMP page
          </a>{" "}
          and its guidelines. The province says it is updating the guidelines
          and forms, so check there before you apply, or call RAMP at{" "}
          <a href="tel:+17804275760">780-427-5760</a>.
        </p>
      </div>

      <h2>How much it can pay</h2>
      <p>
        Up to $12,000 per person in a benefit year, which runs from April 1 to
        March 31, and up to $24,000 within 10 years.
      </p>

      <h2>Who can apply</h2>
      <p>You need to meet one of these:</p>
      <ul>
        <li>You use a wheelchair, at any age.</li>
        <li>You are 65 or older and use a four-wheel walker on an ongoing basis.</li>
        <li>
          You have one of the conditions RAMP lists, such as MS, Parkinson&apos;s,
          ALS, COPD, or a stroke you are not recovering from, and it is getting worse. RAMP looks at whether you are likely to need a wheelchair within 12 months.
        </li>
      </ul>
      <p>
        Your family income must also be under a limit: $36,900 for a single
        adult, or $46,500 for a couple with no dependent children. Larger
        families have higher limits. RAMP may make an exception if you are
        within $1,200 of the limit. You can own, rent, or live with family. You must be a Canadian citizen or permanent resident who has lived in Alberta for 90 days in a row.
      </p>
      <p>
        If you bought your home in the last 24 months, its value can matter
        too. In Edmonton the limit is $420,000.
      </p>

      <h2>What it covers in a bathroom</h2>
      <p>The guidelines list these by name:</p>
      <ul>
        <li>
          Shower stalls and wheel-in showers. A shower stall should be at least
          35 by 60 inches inside, and there are limits on the height of the
          entrance. That can be bigger than your old tub space, so check the
          size with RAMP before you order.
        </li>
        <li>Seats, grab bars and handheld sprays as part of a shower</li>
        <li>A cut-out in your existing bathtub, up to $1,000. This is an opening
          made in the side of the tub so you can step through.</li>
        <li>High-rise toilets and wheelchair-friendly sinks</li>
        <li>Wider doors, up to $3,000 for each door</li>
      </ul>
      <p>
        <strong>Walk-in tubs are not on the list.</strong> If a walk-in tub is
        what you need, ask RAMP before you count on the grant. The{" "}
        <Link href="/guides/sharp-loan-walk-in-tub-alberta">SHARP loan</Link>{" "}
        does name walk-in tubs.
      </p>

      <h2>What your quotes must show</h2>
      <p>
        You need two quotes from two different contractors. RAMP uses the
        lower one, as long as it meets your needs. Each quote must be based on
        a visit to your home and show:
      </p>
      <ul>
        <li>The contractor&apos;s name, address, phone, email and contact person</li>
        <li>The date of the visit</li>
        <li>The work in detail, with materials and labour priced separately</li>
        <li>Work that matches what your health professional recommended</li>
      </ul>
      <p>
        If you are applying to RAMP, tell us before the visit so we can write
        the quote this way.
      </p>

      <h2>How to apply, step by step</h2>
      <ol>
        <li>
          <strong>See a health professional.</strong> A doctor, nurse,
          physical therapist or occupational therapist fills in the
          recommendation form.
        </li>
        <li>
          <strong>Get your two quotes,</strong> and take photos of the bathroom
          as it is now.
        </li>
        <li>
          <strong>Fill in the application</strong> and add the most recent
          Notice of Assessment for you and your spouse or partner. If you rent or live with family, the owner
          signs a form. In a condo, you need a letter from the association.
        </li>
        <li>
          <strong>Send it in.</strong> The province says you should get a
          letter with the decision within 30 days. If anything is missing 60
          days after you first apply, the application is cancelled. There is
          no appeal, but you can apply again.
        </li>
        <li>
          <strong>Have the work done</strong> within 90 days of approval. Send
          the invoice and photos within 14 days of finishing. RAMP then pays
          the contractor directly.
        </li>
      </ol>
      <p>
        RAMP can also look at work that has already been done, if your full
        application reaches them within 120 days of the day the work started.
        You would pay the contractor yourself first, and there is no
        promise it will be approved, so applying before the work is safer.
      </p>

      <h2>If the work costs more than the grant</h2>
      <p>
        You must show RAMP how the rest will be paid before it approves the
        grant. See <Link href="/financing">financing and funding</Link> for
        other help, or{" "}
        <Link href="/request-a-consultation">ask us for a quote</Link>.
      </p>
    </GuideLayout>
  );
}
