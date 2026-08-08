import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { InstagramStrip } from "@/components/sections/InstagramStrip";
import { featuredProjects, projectTiers, projectTypes } from "@/lib/content";
import { locations, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Projects",
  description: `Residential interiors delivered by ${siteConfig.name} across ${siteConfig.city}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Homes we have finished."
        intro={`A selection of recent residential work across ${siteConfig.city}. Every one of these was designed, built and installed by our own teams.`}
      />

      <section className="container-page pb-24 md:pb-32">
        <ProjectIndex
          projects={[...featuredProjects]}
          types={[...projectTypes]}
          // Labels come from the locations config so a city is never named
          // two different ways across the site.
          cities={locations.map((l) => ({ slug: l.slug, label: l.city }))}
        />

        {/* What the tiers mean. Without this the filter is three words with
            no shared definition between us and the visitor. */}
        <Reveal className="mt-20 border-t border-line pt-10">
          <p className="label-eyebrow">What the tiers mean</p>
          <dl className="mt-8 grid gap-8 md:grid-cols-3">
            {projectTiers.map((tier) => (
              <div key={tier.id}>
                <dt className="font-display text-xl text-ink">{tier.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {tier.summary}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <InstagramStrip />
      <ConsultationCta />
    </>
  );
}
