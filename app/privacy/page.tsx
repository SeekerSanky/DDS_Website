import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { addressLine, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${siteConfig.name} handles the information you share.`,
};

/**
 * ⚠️  DRAFT — describes what this site actually does today, which is the part
 * that must be accurate. It is NOT legal advice, and it does not yet cover
 * India's DPDP Act obligations. Have a lawyer review before launch, and update
 * it whenever data handling changes.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="What we do with your information."
      />

      <section className="container-page pb-24 md:pb-32">
        <div className="max-w-2xl space-y-9 text-base leading-relaxed text-ink-muted">
          <div>
            <h2 className="font-display text-2xl text-ink">What we collect</h2>
            <p className="mt-3">
              When you submit the consultation form we collect your name, mobile
              number, and — if you choose to give them — your email address and
              details about your property, such as its type, locality, carpet
              area, scope, timeline and budget range. Nothing on the form is
              collected without you typing or selecting it.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">Why we collect it</h2>
            <p className="mt-3">
              Solely to respond to your enquiry and to prepare for the
              consultation. We do not sell your information, and we do not share
              it with third parties for their own marketing.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">
              Where it is sent
            </h2>
            <p className="mt-3">
              Submissions are delivered to us by email through Resend, and — if
              enabled — as a notification to our own WhatsApp number through
              Meta&rsquo;s WhatsApp Business API. Both are processed by those
              providers on our behalf.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">Instagram content</h2>
            <p className="mt-3">
              Our website displays our own recent Instagram posts. These are
              fetched by our server and re-published here; we do not track you
              across Instagram, and viewing this page does not share your
              details with Meta.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">Analytics</h2>
            <p className="mt-3">
              We record anonymous usage events — such as which pages are viewed
              and whether a consultation form was started or completed — to
              understand how the site is used. These are not tied to your name
              or contact details.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">Your choices</h2>
            <p className="mt-3">
              You can ask us to correct or delete the information you have given
              us at any time. Write to{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="border-b border-accent-soft text-ink transition-colors hover:text-accent"
              >
                {siteConfig.contact.email}
              </a>{" "}
              and we will action it.
            </p>
          </div>

          <div className="border-t border-line pt-8 text-sm">
            <p>
              {siteConfig.legal.registeredName}
              <br />
              {addressLine}
              <br />
              GSTIN {siteConfig.legal.gstin}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
