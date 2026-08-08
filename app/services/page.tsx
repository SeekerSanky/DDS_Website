import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { services, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services",
  description: `Modular kitchens, wardrobes, living rooms and full turnkey interiors, designed and manufactured in-house by ${siteConfig.name}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Designed here. Made here. Installed by us."
        intro="Everything below is produced in our own factory rather than outsourced, which is why we can hold the finish and the timeline to the same standard."
      />

      <section className="container-page pb-24 md:pb-32">
        <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.slug} delay={(i % 3) * 0.06}>
              <div className="border-t border-line pt-6">
                <h2 className="font-display text-2xl text-ink">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {service.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <ConsultationCta />
    </>
  );
}
