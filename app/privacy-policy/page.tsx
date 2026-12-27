import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, phoneDisplay, phoneLink, emailLink } from "@/lib/site";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/structuredData";
import styles from "./privacy.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.legalName} collects, uses, and protects the personal information you share when requesting a walk-in bathtub consultation.`,
  path: "/privacy-policy",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        title="Privacy Policy"
        intro={`How ${siteConfig.legalName} handles the information you share with us.`}
        breadcrumbs={crumbs}
      />

      <section className="section section--sand">
        <div className="container container--narrow">
          <div className={`prose ${styles.policy}`}>
            <p className={styles.updated}>Last updated: January 2027</p>

            <p>
              {siteConfig.companyName} is operated by {siteConfig.legalName}{" "}
              (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). We
              respect your privacy and are committed to protecting the personal
              information you share with us. This policy explains what we collect,
              why, and how we handle it.
            </p>

            <h2>Information we collect</h2>
            <p>
              Most of what we collect is information you choose to give us. When
              you request a consultation or contact us, this may include your
              name, phone number, email address, postal code, what you are
              interested in, who it is for, the best time to reach you, and any
              details you provide about your bathroom or your needs.
            </p>
            <p>
              If you reach our website by clicking one of our advertisements or a
              campaign link, the website also notes which advertisement or
              campaign brought you here. This is a reference code and a few
              campaign labels that the advertising service adds to the page
              address. The website keeps this note in your browser for that visit
              only, and it is removed when you close the tab.
            </p>
            <p>
              When you send our form, we receive that note with your request,
              along with the address of the page the form was on and the type of
              browser and device you used.
            </p>
            <p>
              Our website does not require you to create an account, and we do not
              ask for sensitive financial information through this website.
            </p>

            <h2>How we use your information</h2>
            <p>We use the information you provide to:</p>
            <ul>
              <li>Respond to your enquiry and arrange a consultation;</li>
              <li>Prepare a quote and discuss walk-in bathtub options with you;</li>
              <li>Provide the products and installation services you request;</li>
              <li>Follow up about your request or our services;</li>
              <li>Keep a record of your request and of our contact with you; and</li>
              <li>
                Understand which of our advertisements and web pages lead people
                to contact us.
              </li>
            </ul>
            <p>
              If you tick the box on our form, we may contact you by phone, text
              message and email about your request. You can ask us to stop at any
              time, and we will.
            </p>
            <p>
              Some of our calls are made or answered by an automated phone
              assistant. Calls may be recorded and written out as text so that we
              can follow up on your request accurately.
            </p>
            <p>
              We do not sell your personal information, and we do not use it to
              send unrelated marketing without your consent.
            </p>

            <h2>Sharing your information</h2>
            <p>
              We do not sell or rent your personal information. We may share it
              only with trusted people or service providers who help us operate
              our business and serve you — for example, our own installers — and
              only to the extent needed to respond to your request. We may also
              disclose information where required by law.
            </p>
            <p>
              When you send a request through our website form, it is delivered
              to us by email and saved in our customer records system. The
              companies that provide our email delivery, website hosting and
              database store and process this information for us on servers
              outside Canada, mainly in the United States. They may use it only
              to provide those services to us.
            </p>
            <p>
              To measure our advertising, we may tell Meta (Facebook) that a
              request was received. For this we send Meta your email address and
              phone number in a scrambled form, the advertisement reference if
              you came from one of our Facebook advertisements, the address of
              the page, the type of browser and device you used, and the time of
              your request. We do not send your name, your message or your postal
              code. We do not do this for anyone who has asked us not to contact
              them.
            </p>

            <h2>Keeping your information</h2>
            <p>
              We keep your information only as long as reasonably necessary to
              respond to your request, provide our services, and meet legal or
              record-keeping requirements. We take reasonable steps to protect it
              from loss, misuse, and unauthorized access.
            </p>

            <h2>Cookies, advertising and website analytics</h2>
            <p>
              This website does not set cookies and does not use website
              analytics tools. It does one thing to help us understand our
              advertising: if you arrive by clicking one of our advertisements or
              a campaign link, the website remembers which one, in your browser,
              for that visit only. See &ldquo;Information we collect&rdquo; above.
            </p>
            <p>
              If we add cookies or analytics tools in the future, we will update
              this policy to describe what is collected and how you can manage
              your preferences.
            </p>

            <h2>Your choices</h2>
            <p>
              You can ask us to update or delete the personal information you have
              shared with us, or ask a question about how we handle it, at any
              time. Just contact us using the details below.
            </p>

            <h2>Contact us</h2>
            <p>
              If you have any questions about this Privacy Policy or your
              information, please reach out:
            </p>
            <ul className={styles.contactList}>
              <li>
                <strong>{siteConfig.legalName}</strong> (operating as{" "}
                {siteConfig.companyName})
              </li>
              <li>
                Phone: <a href={phoneLink}>{phoneDisplay}</a>
              </li>
              <li>
                Email: <a href={emailLink}>{siteConfig.email}</a>
              </li>
              <li>Service area: {siteConfig.serviceAreaLabel}</li>
            </ul>

            <h2>Changes to this policy</h2>
            <p>
              We may update this Privacy Policy from time to time. When we do, we
              will revise the &ldquo;last updated&rdquo; date at the top of this
              page.
            </p>

            <p className={styles.disclaimer}>
              This Privacy Policy is provided for general information and is not
              legal advice. You may wish to have it reviewed to ensure it meets
              the requirements that apply to your business.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
