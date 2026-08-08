import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { Process } from "@/components/sections/Process";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { siteConfig, stats } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Studio",
  description: `${siteConfig.name} has designed and built residential interiors from ${siteConfig.locality}, ${siteConfig.city} since ${siteConfig.legal.foundedYear}.`,
};

export default function StudioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Studio"
        title="A design studio with a factory behind it."
        intro={`Since ${siteConfig.legal.foundedYear} we have designed, manufactured and installed interiors from ${siteConfig.locality}, ${siteConfig.city} — keeping the drawing and the making under one roof.`}
      />

      <section className="container-page pb-20">
        <Reveal>
          <MediaFrame ratio="21/9" sizes="100vw" caption="The studio and factory" />
        </Reveal>

        {/* Real, published figures only. Nothing here is rounded up or invented. */}
        <dl className="mt-16 grid grid-cols-2 gap-8 border-y border-line py-12 md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <dt className="label-eyebrow">{stat.label}</dt>
              <dd className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] leading-none text-ink tabular-nums">
                {stat.value}
              </dd>
            </Reveal>
          ))}
        </dl>

        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] text-ink">
              Why the factory matters.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-ink-muted">
              <p>
                Most interior projects fail in the gap between the drawing and
                the making — a design agreed in one place, then handed to a
                vendor who was never in the room for the conversation.
              </p>
              <p>
                We removed that gap. Our 10,000 sq ft facility means the people
                who draw your kitchen and
                the people who build it answer to the same schedule, and a
                problem found on site is solved by a team we employ.
              </p>
              <p>
                It is a slower business to run and a far more predictable one to
                hire. We work in {siteConfig.languages.join(", ")}.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Process />
      <ConsultationCta />
    </>
  );
}
