import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PRIMARY_CTA, siteConfig, stats } from "@/lib/site-config";

/**
 * The homepage hero — copy and proof set OVER the photograph.
 *
 * THE SCRIM IS LOAD-BEARING, not decoration.
 *
 * This photograph is almost entirely cream, pale stone and white. Text laid
 * straight onto it is unreadable, so the gradients below are what make the
 * overlay legal rather than merely pretty.
 *
 * MEASURE AT THE ELEMENT, NOT AT THE GRADIENT STOP. The two gradients composite
 * — effective alpha is 1-(1-a)(1-b) — and each line of copy sits at its own
 * point on both ramps, so no single stop describes what any element actually
 * gets. Checking against a stop overstates the weaker elements badly. The floor
 * is a PURE WHITE pixel, which is not hypothetical: the brightest pixel behind
 * the copy block measures rgb(254,255,253).
 *
 * At the values below the tightest element is the h1 at 4.96:1, and the
 * outline button's border — a UI boundary under 1.4.11, hence ivory/55 rather
 * than /45 — is the next at 3.80:1.
 *
 * Every word is IVORY. Gold cannot reach 4.5:1 at any scrim weight this hero
 * can carry without going muddy, so it appears as the eyebrow's rule instead,
 * where no contrast minimum applies.
 *
 * Two gradients, each doing one job:
 *   left → right   carries the copy block
 *   bottom → top   carries the stats row
 *
 * ⚠️  SOURCE RESOLUTION. The photograph is 1536×1024 — fine on a laptop, still
 * upscaled on a 27" display. A re-export at ~2800px wide remains the biggest
 * quality win available, and nothing in the code substitutes for it.
 */
export function Hero() {
  return (
    <section className="pt-header">
      <div className="relative isolate flex min-h-[86vh] w-full flex-col justify-end overflow-hidden md:min-h-[88vh]">
        <Image
          src="/images/hero-living-room.jpg"
          alt="A wide living room in cream and pale stone — a long modular sofa facing a full-height window over the city, a low travertine table, and a lit media wall in warm oak."
          fill
          // The LCP image. Eagerly loaded, never lazy.
          priority
          sizes="100vw"
          className="-z-10 object-cover"
          style={{ objectPosition: "center 62%" }}
        />

        {/* Copy band. Strongest at the left edge, gone by the right third, so
            the media wall and the armchair stay visible. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-teal/77 via-teal/56 to-teal/7"
        />
        {/* Stats band, and it keeps the copy off a bright floor. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-teal/76 via-teal/31 to-transparent"
        />

        <div className="container-page pt-28 pb-10 md:pt-32">
          <Reveal className="max-w-2xl">
            {/* The gold survives as the rule, not as the words. See the note
                on colour above: at this scrim strength gold type cannot reach
                4.5:1, but a decorative rule carries no contrast minimum. */}
            <p className="label-caps flex items-center gap-3 text-ivory">
              <span aria-hidden="true" className="h-px w-8 shrink-0 bg-gold" />
              {siteConfig.locality}, {siteConfig.city} · Since{" "}
              {siteConfig.legal.foundedYear}
            </p>

            <h1 className="mt-6 font-display text-[clamp(2.5rem,6.5vw,4.75rem)] leading-[1.03] text-ivory">
              {siteConfig.tagline}.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory md:text-lg">
              A {siteConfig.city} studio designing considered, crafted interiors
              for people who intend to stay.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              {/* Fixed colours, not theme tokens: this sits on a dark scrim in
                  BOTH themes, so the usual light-theme treatment would vanish. */}
              <ButtonLink
                href={PRIMARY_CTA.href}
                size="lg"
                className="bg-gold text-teal hover:bg-gold-lift"
              >
                {PRIMARY_CTA.label}
              </ButtonLink>

              <ButtonLink
                href="/projects"
                size="lg"
                variant="outline"
                className="border-ivory/55 text-ivory hover:border-ivory hover:text-ivory"
              >
                See our work
              </ButtonLink>
            </div>

            <p className="mt-6 text-xs text-ivory/85">
              No obligation. We reply {siteConfig.responseTime}.
            </p>
          </Reveal>
        </div>

        {/*
          Proof, held on the image rather than below it.

          `flex-col-reverse` puts the figure above its label on screen while
          keeping <dt> before <dd> in the DOM, which is the order the markup
          has to be in. The previous version carried a duplicate sr-only label,
          so a screen reader announced every stat's name twice.
        */}
        <Reveal delay={0.12} className="bg-teal/74">
          <dl className="container-page grid grid-cols-2 gap-x-8 gap-y-7 border-t border-ivory/25 py-8 md:grid-cols-4 md:py-10">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="label-caps mt-2 text-ivory/85">{stat.label}</dt>
                <dd className="font-display text-3xl leading-none text-ivory md:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
