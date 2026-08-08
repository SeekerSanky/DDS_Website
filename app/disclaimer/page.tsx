import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `What the estimates, images and advice on the ${siteConfig.name} website do and do not represent.`,
};

/**
 * ⚠️  DRAFT — have a lawyer review before launch.
 *
 * Unlike most disclaimer pages, everything here is specific to what this site
 * actually does: it runs a price estimator, publishes advice articles, and
 * shows project photography. Those are the three things a visitor could
 * reasonably rely on, so those are the three things this page addresses.
 *
 * Generic boilerplate would be shorter and would protect nobody.
 */
export default function DisclaimerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Disclaimer"
        title="What this site does and does not promise."
      />

      <section className="container-page pb-24 md:pb-32">
        <div className="max-w-2xl space-y-9 text-base leading-relaxed text-ink-muted">
          <div>
            <h2 className="font-display text-2xl text-ink">
              Cost estimates are indicative
            </h2>
            <p className="mt-3">
              The range shown by our cost calculator is generated from our
              published turnkey starting prices and the options you select. It
              assumes a standard-height apartment in a ready-to-occupy building
              and excludes civil work, plumbing and electrical rerouting,
              appliances and loose furniture.
            </p>
            <p className="mt-3">
              Two homes of the same size can differ substantially depending on
              the floor plan, the condition of the property and the amount of
              joinery involved.{" "}
              <strong className="font-normal text-ink">
                No figure on this site is a quotation.
              </strong>{" "}
              A binding price is issued only after a site visit, in writing.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">
              Guides are general, not personal advice
            </h2>
            <p className="mt-3">
              Our guides and design ideas describe what we have found to work
              across the homes we have built. They are general information, not
              advice for your specific property, and they are not structural,
              electrical, legal or financial advice. Structural changes and
              services work should always be assessed on site by a qualified
              professional and cleared with your building association where
              required.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">
              Project photography
            </h2>
            <p className="mt-3">
              Images show completed projects, published with our clients&rsquo;
              consent. They are shown as examples of our work, not as a
              specification: the materials, finishes, appliances and styling in
              a photograph are particular to that home and are not implied to be
              included in yours. Anything shown as a visualisation or 3D render
              is a representation of an intended design, and the built result
              can vary.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">
              Timelines
            </h2>
            <p className="mt-3">
              Any duration mentioned on this site is typical rather than
              guaranteed, and assumes drawings are signed off and material
              selections confirmed promptly. Society restrictions, discovered
              site conditions and late changes all move a schedule. Your project
              agreement carries the timeline that actually applies to you.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">External links</h2>
            <p className="mt-3">
              Where we link to another website, we do not control it and are not
              responsible for its content or its handling of your information.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">Reaching us</h2>
            <p className="mt-3">
              If anything on this site looks wrong or out of date, tell us at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-accent underline underline-offset-4 hover:text-ink"
              >
                {siteConfig.contact.email}
              </a>{" "}
              and we will correct it.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
