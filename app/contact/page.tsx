import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { WhatsAppCtaLink } from "@/components/cta/WhatsAppCtaLink";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { formatAddress, publishedLocations, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call, message or visit ${siteConfig.name}. ${siteConfig.hours.display}. We reply ${siteConfig.responseTime}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to us."
        intro="Call, message, or come and see the workshop. Whichever suits you — there is no wrong way in."
      />

      <section className="container-page pb-24 md:pb-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          {/* ── Ways to reach us ─────────────────────────────────── */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="label-eyebrow">Direct</h2>
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="mt-4 block font-display text-3xl text-ink transition-colors hover:text-accent"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="mt-2 block min-h-11 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                {siteConfig.contact.email}
              </a>

              <div className="mt-6">
                <WhatsAppCtaLink source="contact_page" className="border-ink/25" />
              </div>

              <p className="mt-6 text-sm text-ink-muted">
                {siteConfig.hours.display} · Closed Sunday
              </p>
            </Reveal>

            <Reveal delay={0.06} className="mt-14">
              <h2 className="label-eyebrow">
                {publishedLocations.length > 1 ? "Studios" : "Studio"}
              </h2>

              <ul className="mt-6 space-y-8">
                {publishedLocations.map((location) => (
                  <li key={location.slug} className="border-t border-line pt-5">
                    <h3 className="font-display text-xl text-ink">
                      {location.city}
                      {location.isHeadOffice && (
                        <span className="ml-3 label-caps text-ink-muted">
                          Head office
                        </span>
                      )}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {formatAddress(location)}
                    </p>
                    <p className="mt-2 text-sm text-ink-muted">
                      {location.hours.display}
                    </p>
                    {location.mapUrl && (
                      <a
                        href={location.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-11 items-center border-b border-accent-soft pb-0.5 label-caps text-ink transition-colors hover:text-accent"
                      >
                        Open in maps
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* ── Form ─────────────────────────────────────────────── */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-3xl text-ink md:text-4xl">
                Send us a message.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
                For anything that is not a consultation booking. If you are
                ready to start a project,{" "}
                <Link
                  href="/consultation"
                  className="text-accent underline underline-offset-4 hover:text-ink"
                >
                  book a free consultation
                </Link>{" "}
                instead — it asks the right questions.
              </p>

              <div className="mt-10">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
