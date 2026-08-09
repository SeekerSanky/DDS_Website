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
              This site has three forms — the consultation request, the cost
              estimator and the contact page. All of them collect your name and
              mobile number, and — if you choose to give them — your email
              address, your locality and whatever you write in the message box.
              The consultation form also asks about your property: its type,
              carpet area, scope, timeline and budget range. The cost estimator
              additionally records the price range it showed you, so that we
              both have the same figure in front of us later.
            </p>
            <p className="mt-3">
              Each form carries a tick box asking whether we may reply on
              WhatsApp. It is your choice, we record your answer with the
              enquiry, and you can tell us to stop at any time.
            </p>
            <p className="mt-3">
              Nothing on any form is collected without you typing or selecting
              it.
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
            <h2 className="font-display text-2xl text-ink">
              Analytics and advertising
            </h2>
            <p className="mt-3">
              We record usage events — such as which pages are viewed and
              whether a form was started or completed — to understand how the
              site is used. These are not tied to your name or contact details.
            </p>
            <p className="mt-3">
              We advertise on Facebook and Instagram. When those campaigns are
              running, this site loads the Meta Pixel, which sets cookies in
              your browser and tells Meta which pages you viewed here and
              whether you submitted a form. Meta uses that to measure our ads
              and to show you ours and others&rsquo; advertising. It is
              governed by Meta&rsquo;s own data policy, and you can limit it in
              your Facebook or Instagram ad settings, or by blocking cookies in
              your browser.
            </p>
            <p className="mt-3">
              If you arrive from an advertisement or a campaign link, we also
              keep the campaign labels from that web address — for example
              which advert you clicked — in your browser for the length of your
              visit, and attach them to any enquiry you send. This tells us
              which advert brought you here. It holds nothing that identifies
              you, and it is discarded when you close the tab.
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
