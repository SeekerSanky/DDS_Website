import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { addressLine, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms",
  description: `The terms on which ${siteConfig.name} provides this website and its services.`,
};

/**
 * ⚠️  DRAFT — MUST BE REVIEWED BY A LAWYER BEFORE LAUNCH.
 *
 * What is written below describes how the studio actually appears to operate
 * from this codebase — the quote estimator is indicative, the consultation is
 * free, pricing is confirmed in writing. That factual part is accurate and is
 * the part that matters most.
 *
 * What it is NOT: a substitute for terms drafted against the studio's real
 * contracts, warranty position and payment schedule. Several sections below
 * are deliberately marked as needing the studio's own figures rather than
 * invented ones — an invented warranty period or cancellation window is worse
 * than none, because a customer may rely on it.
 */
export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Terms"
        title="The terms of using this site."
      />

      <section className="container-page pb-24 md:pb-32">
        <div className="max-w-2xl space-y-9 text-base leading-relaxed text-ink-muted">
          <p>
            These terms govern your use of this website. They are not the
            contract for a project — that is a separate, signed agreement with
            its own scope, schedule and payment terms.
          </p>

          <div>
            <h2 className="font-display text-2xl text-ink">Who we are</h2>
            <p className="mt-3">
              {siteConfig.legal.registeredName}, {addressLine}. GSTIN{" "}
              {siteConfig.legal.gstin}. You can reach us at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-accent underline underline-offset-4 hover:text-ink"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">
              Estimates are not quotes
            </h2>
            <p className="mt-3">
              The cost calculator on this site returns an{" "}
              <strong className="font-normal text-ink">indicative range</strong>{" "}
              generated from our published starting prices and the options you
              select. It is a planning aid, not an offer, and it does not bind
              either of us. A binding price is only ever the itemised written
              quote issued after a site visit and signed by both parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">
              Published prices
            </h2>
            <p className="mt-3">
              Package starting prices shown on this site are the entry point for
              a standard scope and can change. The price that applies to your
              project is the one in your signed quote.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">Consultations</h2>
            <p className="mt-3">
              The first consultation is free and places you under no obligation.
              Booking one does not reserve production capacity or hold a price.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">
              Images and content
            </h2>
            <p className="mt-3">
              Photographs, drawings, text and designs on this site belong to us
              or are used with permission. Please do not reproduce them without
              asking. Project images show completed work; materials, finishes
              and styling shown in one home are not a promise of what is
              included in yours.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">
              Accuracy of this site
            </h2>
            <p className="mt-3">
              We keep this site as accurate as we reasonably can, but we do not
              warrant that everything on it is complete or current at all times.
              Where something here conflicts with your signed agreement, the
              signed agreement governs.
            </p>
          </div>

          {/*
            The sections a lawyer must supply from the studio's real contracts.
            Left explicitly named rather than filled with plausible-sounding
            defaults: a customer can rely on a published warranty period, so an
            invented one creates a liability that did not previously exist.
          */}
          <div className="border-t border-line pt-9">
            <h2 className="font-display text-2xl text-ink">
              Still to be confirmed
            </h2>
            <p className="mt-3">
              The following are governed by your project agreement and are not
              yet summarised here: warranty period and what it covers, payment
              schedule and milestones, cancellation and refund terms, delay and
              force-majeure provisions, and the governing law and jurisdiction
              for disputes.
            </p>
            <p className="mt-3">
              Ask us for the current project agreement and we will send it
              before you commit to anything.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
