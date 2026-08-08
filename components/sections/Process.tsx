import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PRIMARY_CTA } from "@/lib/site-config";
import { processSteps } from "@/lib/content";

/**
 * Process sits immediately before the ask, and that placement is the point.
 *
 * What stops people booking an interior consultation is rarely taste — it is
 * not knowing what they are committing to, or fearing a hard sell. Showing the
 * whole path, with step 01 named as free and unhurried, removes that friction
 * at exactly the moment it would otherwise bite.
 */
export function Process() {
  return (
    <section className="container-page py-24 md:py-40">
      <Reveal className="max-w-2xl">
        <p className="label-eyebrow">How we work</p>
        <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.1] text-ink">
          Five steps, and no surprises in any of them.
        </h2>
      </Reveal>

      <ol className="mt-16 border-t border-line">
        {processSteps.map((step, i) => (
          <Reveal as="li" key={step.step} delay={i * 0.05}>
            <div className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-10">
              <p className="font-body text-sm tabular-nums tracking-[0.14em] text-accent md:col-span-2">
                {step.step}
              </p>
              <h3 className="font-display text-2xl text-ink md:col-span-4 md:text-[1.75rem]">
                {step.title}
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-ink-muted md:col-span-6">
                {step.body}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-14">
        <ButtonLink href={PRIMARY_CTA.href} size="lg">
          {PRIMARY_CTA.label}
        </ButtonLink>
      </Reveal>
    </section>
  );
}
