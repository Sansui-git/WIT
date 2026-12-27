import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { fundingCheckedDate } from "@/lib/site";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("sharp-loan-walk-in-tub-alberta");

const SHARP_URL = "https://www.alberta.ca/seniors-home-adaptation-repair-program";

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function SharpGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro="SHARP is an Alberta government loan that lets seniors use the value of their home to pay for safety work, with no monthly payments. Walk-in tubs are one of its own examples."
    >
      <div className="guide-box">
        <p>
          <strong>This is a government program, not ours.</strong> We checked
          these details against the official page in {fundingCheckedDate}.
          Rules and rates change, so confirm them on the{" "}
          <a href={SHARP_URL} target="_blank" rel="noopener noreferrer">
            official SHARP page
          </a>{" "}
          or call Alberta Supports at{" "}
          <a href="tel:+18776449992">1-877-644-9992</a>.
        </p>
      </div>

      <h2>How the loan works</h2>
      <ul>
        <li>You can borrow up to $40,000 against the value of your home.</li>
        <li>There are no monthly payments. You can repay it early if you wish.</li>
        <li>
          It must be repaid when you sell the home, are no longer a registered
          owner, or no longer live there as your main home.
        </li>
        <li>
          The interest rate is 4.45%, reviewed every April and October. It is
          simple interest, charged only on the amount you borrowed.
        </li>
        <li>
          The province registers the loan against your land title. It is a
          real debt on the home, so talk it over with your family first.
        </li>
      </ul>

      <h2>Who can apply</h2>
      <ul>
        <li>You are 65 or older. In a couple, only one of you needs to be.</li>
        <li>Your household income is $75,000 a year or less.</li>
        <li>You own the home, it is your main home, and it is insured.</li>
        <li>You have lived in Alberta for at least three months.</li>
        <li>You are a Canadian citizen or permanent resident.</li>
        <li>
          You will still have at least 25% equity in the home after the loan,
          based on its municipal assessed value.
        </li>
      </ul>
      <p>
        Some charges on a land title, such as a reverse mortgage, must be
        removed before you can qualify.
      </p>

      <h2>How to apply, step by step</h2>
      <ol>
        <li>
          <strong>Get a written estimate.</strong> The program needs one, or
          receipts. We give you a written quote after a free in-home visit.
        </li>
        <li>
          <strong>Read the information guide.</strong> It is on the official
          page, and the application form is inside it.
        </li>
        <li>
          <strong>Fill in and sign the Loan Application and Agreement.</strong>
        </li>
        <li>
          <strong>Gather your papers.</strong> These include your property tax
          assessment or bill and the written estimate.
        </li>
        <li>
          <strong>Send it in</strong> online, by fax, or by mail. The official
          page lists each option.
        </li>
        <li>
          <strong>Wait for the decision in writing.</strong> Staff may call you
          or your contractor with questions. If you are approved, the money
          goes into your bank account.
        </li>
      </ol>

      <h2>Should you wait for approval before starting?</h2>
      <p>
        If you need the loan to pay for the work, waiting is the safer choice.
        SHARP can also cover work you have already paid for, if it was done
        within the 12 months before they receive your application. There is no
        promise that you will be approved.
      </p>
      <p>
        The program also describes cancellation rights if you sign a contract
        and are then found not to be eligible. They have conditions and time
        limits, so read that part of the official page before you sign.
      </p>

      <h2>If you do not qualify</h2>
      <p>
        Seniors with lower incomes who are turned down for the loan may be
        considered for a grant for basic, essential home repairs. Staff look
        at this when they review your application. The federal Home
        Accessibility Tax Credit is separate and may also help. See{" "}
        <Link href="/financing">financing and funding</Link>.
      </p>
      <p>
        To get the written estimate you need,{" "}
        <Link href="/request-a-consultation">request a free consultation</Link>.
      </p>
    </GuideLayout>
  );
}
