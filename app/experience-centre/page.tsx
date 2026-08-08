import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { LocationDetail } from "@/components/locations/LocationDetail";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { formatAddress, publishedLocations, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Experience Centre",
  description: `Visit a ${siteConfig.name} experience centre and see the materials, hardware and finishes in daylight before you commit to anything.`,
};

/**
 * Index of every published studio.
 *
 * With one studio published this renders that studio in full, so the page is
 * never a list of one. As soon as a second is published it becomes a proper
 * index — no code change, just the `published` flag in lib/site-config.ts.
 */
export default function ExperienceCentrePage() {
  const single = publishedLocations.length === 1 ? publishedLocations[0] : null;

  return (
    <>
      <PageHeader
        eyebrow="Experience Centre"
        title="Come and touch the materials."
        intro="Finishes photograph differently to how they look in your home. Visit us and see the hardware, veneers and stone in daylight before you commit to anything."
      />

      {single ? (
        <LocationDetail location={single} />
      ) : (
        <section className="container-page pb-24 md:pb-32">
          <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {publishedLocations.map((location, i) => (
              <Reveal as="li" key={location.slug} delay={i * 0.06}>
                <Link
                  href={`/experience-centre/${location.slug}`}
                  className="group block"
                >
                  <div className="overflow-hidden">
                    <MediaFrame
                      ratio="3/2"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      caption={`${location.city} experience centre`}
                      className="transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.02]"
                    />
                  </div>

                  <p className="label-eyebrow mt-6">
                    {location.isHeadOffice ? "Head office" : "Studio"}
                  </p>

                  <h2 className="mt-3 font-display text-3xl text-ink transition-colors duration-200 group-hover:text-accent">
                    {location.city}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {formatAddress(location)}
                  </p>

                  <p className="mt-3 text-sm text-ink-muted">
                    {location.hours.display}
                  </p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      <ConsultationCta />
    </>
  );
}
