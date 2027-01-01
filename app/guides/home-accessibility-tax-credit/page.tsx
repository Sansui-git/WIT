import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { fundingCheckedDate, taxCreditMax } from "@/lib/site";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("home-accessibility-tax-credit");
const HATC_URL = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html";

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function TaxCreditGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro="This federal credit lowers your income tax when you make a home safer for a senior or a person with a disability. A walk-in tub or shower can count."
    >
      <div className="guide-box">
        <p>
          <strong>This is general information, not tax advice.</strong> We
          checked it against government sources in {fundingCheckedDate}.
          Confirm your own case with a tax preparer or on the{" "}
          <a href={HATC_URL} target="_blank" rel="noopener noreferrer">
            official page for line 31285
          </a>
          .
        </p>
      </div>

      <h2>What it is worth</h2>
      <p>
        You can claim up to $20,000 of costs a year for a home. Since 2026 the
        credit is 14% of what you claim, so the most it can lower your
        federal tax by is {taxCreditMax}. For example, $10,000 of costs would
        lower your tax by up to $1,400.
      </p>
      <p>
        <strong>It only lowers tax you owe.</strong> If you owe no federal
        tax, you do not get the credit as cash. In that case, ask a tax preparer whether your spouse or another relative can claim it.
      </p>

      <h2>Who it is for</h2>
      <p>The work must help someone who is either:</p>
      <ul>
        <li>65 or older at the end of the year, or</li>
        <li>eligible for the disability tax credit, at any age.</li>
      </ul>
      <p>
        That person can claim it. So can a spouse. A son, daughter or other close relative may be able to, but usually only if they can also claim certain other tax amounts for that person, such as the Canada caregiver amount. Helping a parent is not enough by itself. The claim can be shared, but
        the total for the home stays at $20,000. There are rules about who
        owns the home and who lives there.
      </p>

      <h2>What counts</h2>
      <p>
        The work must be lasting, become part of the home, and either help the
        person get around or lower the risk of them being hurt. Paid work by a
        contractor or plumber generally counts, along with materials and
        fixtures.
      </p>
      <p>These do not count:</p>
      <ul>
        <li>Routine repairs and maintenance</li>
        <li>Household appliances</li>
        <li>Interest or other financing costs</li>
        <li>Work done mainly to raise the value of the home</li>
        <li>Your own labour, if you do the work yourself</li>
        <li>
          Work done by a relative, unless they are registered for GST/HST
        </li>
      </ul>

      <h2>A rule that changed for 2026</h2>
      <p>
        Before 2026, one bill could be claimed under both this credit and the
        medical expense credit. That ended on January 1, 2026. Older articles may still describe the old rule. A tub or shower
        may fit under either one, so ask your tax preparer which is better for
        you.
      </p>
      <p>
        Government grants do not reduce this credit.
      </p>

      <h2>What to keep</h2>
      <p>
        You do not send receipts with your return, but the CRA can ask for
        them later. Keep:
      </p>
      <ul>
        <li>
          An invoice showing the contractor&apos;s name, address and GST number,
          what was done, where, and when
        </li>
        <li>Proof that it was paid in full</li>
      </ul>

      <h2>How to claim it</h2>
      <p>
        Fill in the chart for line 31285 on the Federal Worksheet, and put the
        result on line 31285 of your return. Claim it for the year the work
        was done.
      </p>
      <p>
        There is other help too. See{" "}
        <Link href="/financing">financing and funding</Link>, or read about{" "}
        <Link href="/guides/sharp-loan-walk-in-tub-alberta">
          Alberta&apos;s SHARP loan
        </Link>
        .
      </p>
    </GuideLayout>
  );
}
