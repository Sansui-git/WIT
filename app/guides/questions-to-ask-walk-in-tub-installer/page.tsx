import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getGuide } from "@/lib/guides";
import GuideLayout from "@/components/GuideLayout";

const guide = getGuide("questions-to-ask-walk-in-tub-installer");

export const metadata: Metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
});

export default function InstallerQuestionsGuidePage() {
  return (
    <GuideLayout
      guide={guide}
      intro="A walk-in tub is a big purchase, and the company that installs it matters as much as the tub. Ask these twelve questions of every company you talk to, including us."
    >
      <p>
        You do not need to ask them all at once. Have this list ready
        for each company you speak to, and write the answers down. Then you
        can compare them side by side afterwards.
      </p>

      <h2>The people and the visit</h2>
      <h3>1. Who will do the installation?</h3>
      <p>
        <strong>Why it matters.</strong> Some companies sell the tub and hand
        the work to a subcontractor. If something goes wrong later, you want
        to know who is responsible for fixing it.
      </p>
      <p>
        <strong>A good answer.</strong> They tell you plainly who will be in
        your home, whether those people work for the company, and who you call
        after the job is done.
      </p>

      <h3>2. Is the home visit free, and is the quote in writing?</h3>
      <p>
        <strong>Why it matters.</strong> A price given without seeing the
        bathroom is a guess. A written quote lets you compare companies, and
        it holds the company to its number.
      </p>
      <p>
        <strong>A good answer.</strong> The visit costs nothing and commits
        you to nothing. They leave a written quote with one full price.
      </p>

      <h2>The quote</h2>
      <h3>3. What does the quote include?</h3>
      <p>
        <strong>Why it matters.</strong> Two quotes can be far apart because
        they do not cover the same work. Ask about each of these:
      </p>
      <ul>
        <li>Taking out the old tub and hauling it away</li>
        <li>Changes to the plumbing</li>
        <li>Electrical work, if the tub has jets or heat</li>
        <li>Repairing and finishing the walls and floor around the new tub</li>
        <li>Cleanup and disposal</li>
      </ul>
      <p>
        <strong>A good answer.</strong> Each item is written on the quote as
        included, or has a price beside it. Our guide to{" "}
        <Link href="/guides/walk-in-tub-cost-edmonton">
          what a walk-in tub costs in Edmonton
        </Link>{" "}
        explains what changes the price.
      </p>

      <h3>4. Will my hot water tank fill this tub?</h3>
      <p>
        <strong>Why it matters.</strong> A walk-in tub usually holds more
        water than a regular bath. If the tank is small, the water can run
        cool before the tub is full.
      </p>
      <p>
        <strong>A good answer.</strong> They look at your tank during the
        visit and compare it with the tub they recommend. If something needs
        to change, they tell you before you sign, with the cost.
      </p>

      <h3>5. How much is the deposit, and when is the rest due?</h3>
      <p>
        <strong>Why it matters.</strong> You should know what you owe at each
        stage before you sign. Once most of the money is paid, you have little
        left to hold back if the work is not finished properly.
      </p>
      <p>
        <strong>A good answer.</strong> A payment schedule in writing: what is
        due when you order, what is due when the work is finished, and how you
        can pay.
      </p>

      <h3>6. Is this price only good today?</h3>
      <p>
        <strong>Why it matters.</strong> A &ldquo;sign today&rdquo; discount
        is a pressure tactic. It is meant to stop you from comparing quotes or
        talking it over with your family. A fair price today is still a fair
        price next week.
      </p>
      <p>
        <strong>A good answer.</strong> The quote says how long the price
        holds, and nobody minds if you take time to think. If you feel pushed,
        treat that as a warning sign.
      </p>

      <h2>The work</h2>
      <h3>7. How long will my bathroom be out of use?</h3>
      <p>
        <strong>Why it matters.</strong> You need to plan how you will wash in
        the meantime, most of all if it is your only bathroom.
      </p>
      <p>
        <strong>A good answer.</strong> A clear number of days for your
        bathroom, given after they have seen it, and a plain answer about what
        could make it longer. Most walk-in tub and walk-in shower installs take
        one to two days.
      </p>

      <h3>8. Who does the plumbing and electrical work, and who gets the permits?</h3>
      <p>
        <strong>Why it matters.</strong> Jets and heated seats need power, and
        water and electricity sit close together in a bathroom. This work
        should be done by someone licensed to do it.
      </p>
      <p>
        <strong>A good answer.</strong> They name the trade that does each
        part, confirm that person is licensed, and say who arranges any permit
        the work needs.
      </p>

      <h3>9. What happens if you find hidden water damage?</h3>
      <p>
        <strong>Why it matters.</strong> Nobody can see behind the wall or
        under the old tub until it comes out. An old leak can leave rot or
        mould that has to be dealt with before the new tub goes in.
      </p>
      <p>
        <strong>A good answer.</strong> They stop and show you what they
        found. They give you a price for the extra work in writing, and they
        wait for your yes before going on.
      </p>

      <h2>Paperwork and proof</h2>
      <h3>10. What is the warranty on the tub and on the labour?</h3>
      <p>
        <strong>Why it matters.</strong> These are two separate things. The
        tub may be covered by the company that made it, and the installation
        by the company that put it in. If there is a leak, you need to know
        which one to call.
      </p>
      <p>
        <strong>A good answer.</strong> Both warranties in writing before you
        sign: how long each one lasts, what each one covers, and who you call.
      </p>

      <h3>11. Will you help with the paperwork for Alberta programs?</h3>
      <p>
        <strong>Why it matters.</strong> Provincial and federal programs can
        help pay for a safer bathroom, and some of them need the quote written
        a certain way.
      </p>
      <p>
        <strong>A good answer.</strong> They know the programs and will write
        the quote the way the program asks. They are also honest that the
        government decides who is approved, not the company. Our{" "}
        <Link href="/financing">financing and funding</Link> page explains
        each program.
      </p>

      <h3>12. Can I read reviews or talk to past customers?</h3>
      <p>
        <strong>Why it matters.</strong> Anyone can say they do good work.
        People who have had the work done can tell you whether the company
        showed up, kept to the price, and came back when asked.
      </p>
      <p>
        <strong>A good answer.</strong> They point you to reviews on a site
        they do not control, such as Google, and do not mind you reading the
        poor ones too.
      </p>

      <div className="guide-box">
        <p>
          <strong>How we answer the first few.</strong> Our own installers do
          the work. The in-home visit is free, we check your hot water tank
          while we are there, and we leave you a written quote. We do not give
          prices over the phone. Have the rest of this list ready for{" "}
          <Link href="/request-a-consultation">your visit</Link> and ask us
          every one.
        </p>
      </div>

      <p>
        Still deciding whether a walk-in tub is right for you at all? Read{" "}
        <Link href="/guides/is-a-walk-in-tub-worth-it">
          is a walk-in tub worth it?
        </Link>{" "}
        first.
      </p>
    </GuideLayout>
  );
}
