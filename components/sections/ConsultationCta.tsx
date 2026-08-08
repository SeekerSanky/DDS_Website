import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppCtaLink } from "@/components/cta/WhatsAppCtaLink";
import { PRIMARY_CTA, siteConfig } from "@/lib/site-config";

/**
 * The ask.
 *
 * Filled with the logo's teal, so after a page of warm ivory this lands as the
 * visual climax rather than one more section — and in the brand's own colour.
 * Two routes only, form or WhatsApp, because a third would turn a decision
 * into a menu.
 */
export function ConsultationCta({ context }: { context?: string }) {
  return (
    // The inverted panel. On ivory it goes teal; on the dark page it cannot go
    // darker, so `panel` lifts away from the background instead. Either way it
    // is the one block on the page that is not the page's own colour.
    <section className="bg-panel py-24 text-panel-ink md:py-36">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          {/* The logo's gold. 7.90:1 on the light theme's panel, 5.70:1 on the
              dark theme's lifted one — AA on both. */}
          <p className="label-caps text-panel-accent">
            Start here
          </p>

          <h2 className="mt-6 font-display text-[clamp(2.25rem,5.5vw,4rem)] leading-[1.08]">
            Tell us about your home.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-panel-muted">
            Your first consultation is free and completely without obligation —
            an unhurried conversation about how you live, and what the space
            could become.
          </p>

          <div className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            {/* Inverted against the panel: ivory fill, panel-coloured label,
                warming to gold on hover. */}
            <ButtonLink
              href={PRIMARY_CTA.href}
              size="lg"
              className="w-full bg-panel-ink text-panel hover:bg-panel-accent hover:text-panel sm:w-auto"
            >
              {PRIMARY_CTA.label}
            </ButtonLink>

            <WhatsAppCtaLink
              context={context}
              source="consultation_cta"
              className="w-full border border-panel-ink/30 text-panel-ink hover:border-panel-ink sm:w-auto"
            />
          </div>

          <p className="mt-7 text-xs text-panel-muted/75">
            We reply {siteConfig.responseTime}, {siteConfig.city} time.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
