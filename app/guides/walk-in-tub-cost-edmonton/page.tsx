import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  pricing,
  showerPriceLabel,
  fundingPrograms,
  fundingCheckedDate,
  phoneLink,
  phoneDisplay,
} from "@/lib/site";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("walk-in-tub-cost-edmonton");

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function CostGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro={`The short answer: our complete, professionally installed walk-in tub projects start from ${pricing.startingPrice}. Here is what that covers, what moves the price, and the programs that can help you pay for it.`}
    >
      <h2>What the price covers</h2>
      <p>
        Our walk-in tub projects start from{" "}
        <strong>{pricing.startingPrice}, installed</strong>. That is a complete
        project: the tub, the installation, and the cleanup. Walk-in showers
        and tub-to-shower conversions are {showerPriceLabel}.
      </p>
      <p>
        Your own price depends on the tub you choose, the options you add, and
        what your bathroom needs. That is why we give the exact figure in
        writing, after we have seen the room, and not over the phone.
      </p>

      <h2>What changes the price</h2>
      <h3>1. The kind of tub</h3>
      <ul>
        <li>
          <strong>Soaker tubs</strong> are the simplest: a door, a low step
          in, a seat, and grab bars.
        </li>
        <li>
          <strong>Hydrotherapy tubs</strong> add warm-water or air jets, which
          adds to the cost of the tub and the work to install it.
        </li>
        <li>
          <strong>Wide-door tubs for larger people</strong> are bigger and
          more heavily built.
        </li>
        <li>
          <strong>Compact tubs</strong> are made to fit where a standard
          bathtub sits now, which often means less work on the room.
        </li>
      </ul>

      <h3>2. The options you add</h3>
      <p>
        Jets, a heated seat and backrest, coloured lighting, a faster drain,
        and a handheld shower are all choices. None of them is needed for the
        tub to be safe. We explain what each one does so you only pay for what
        you will use. Our{" "}
        <Link href="/features-and-options">features and options</Link> page
        lists them.
      </p>

      <h3>3. Your bathroom</h3>
      <p>This is the part nobody can price without seeing it:</p>
      <ul>
        <li>Taking out and removing the old tub or shower</li>
        <li>Changes to the plumbing so the new tub fills and drains properly</li>
        <li>
          Your hot water tank. A walk-in tub holds more water than a regular
          bath, so a small tank may not fill it with warm water
        </li>
        <li>Electrical work, if you choose jets or heat</li>
        <li>Finishing the walls and floor around the new tub</li>
        <li>The route into the bathroom, including the width of the doorway</li>
      </ul>

      <h2>Programs that can help you pay for it</h2>
      <p>
        These are government programs, not ours, and each has its own rules.
        We last checked them against the official pages in {fundingCheckedDate}.
      </p>
      {fundingPrograms.map((f) => (
        <div key={f.short} className="guide-box">
          <h3 style={{ marginTop: 0 }}>
            {f.name} ({f.short})
          </h3>
          <p>
            <strong>{f.kind}.</strong> {f.summary}
          </p>
          <ul>
            {f.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <p>
            <a href={f.url} target="_blank" rel="noopener noreferrer">
              Official {f.short} page
            </a>
          </p>
        </div>
      ))}
      <p>
        Our <Link href="/financing">financing and funding</Link> page goes
        through each program, and we can help you work out which may apply.
      </p>

      <h2>Questions to ask when you compare quotes</h2>
      <p>
        Two quotes can look very different because they do not cover the same
        work. Whoever you get a quote from, ask:
      </p>
      <ul>
        <li>Is installation included, or only the tub?</li>
        <li>Is removing and disposing of the old tub included?</li>
        <li>Is the plumbing and any electrical work included?</li>
        <li>Who finishes the walls and floor around the tub?</li>
        <li>Will my hot water tank fill this tub? If not, what will that cost?</li>
        <li>Who does the installation: your own people or a subcontractor?</li>
        <li>What does the warranty cover, and who do I call?</li>
        <li>Is this the full price, in writing?</li>
      </ul>

      <h2>Why we do not quote over the phone</h2>
      <p>
        A price given without seeing the bathroom is a guess, and guesses tend
        to grow once the work starts. A free in-home visit takes the guessing
        out. We measure, look at the plumbing and the hot water tank, listen
        to what you need, and then give you one clear number in writing.
        There is no obligation, and nobody will press you to decide that day.
      </p>
      <p>
        To book a visit, <Link href="/request-a-consultation">request a consultation</Link>{" "}
        or call <a href={phoneLink}>{phoneDisplay}</a>.
      </p>
    </GuideLayout>
  );
}
