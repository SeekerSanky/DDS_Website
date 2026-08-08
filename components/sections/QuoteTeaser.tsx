import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { packages } from "@/lib/site-config";

/**
 * Drive to the cost calculator.
 *
 * Price is the question every visitor arrives with and most leave without an
 * answer to. Naming a real starting figure here — the same published number
 * the estimator is anchored to — is what makes the link worth clicking.
 *
 * Placed AFTER the process section: a price shown before the visitor
 * understands what they are buying is just a number to flinch at.
 */
export function QuoteTeaser() {
  const entry = packages[0];

  return (
    // Panel tokens, same as ConsultationCta — see the note there.
    <section className="bg-panel py-20 md:py-28">
      <div className="container-page">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-7">
            <p className="label-eyebrow text-panel-accent">Cost calculator</p>
            <h2 className="mt-5 font-display text-3xl leading-tight text-panel-ink md:text-4xl">
              Find out what it costs, before you talk to anyone.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-panel-muted">
              Three questions and you have an honest range on screen — no form
              in the way, and every assumption behind the number shown to you.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="md:col-span-5">
            <div className="border-t border-panel-ink/20 pt-6">
              <p className="label-caps text-panel-muted">
                {entry.size} turnkey, starting at
              </p>
              {/* The published figure is the whole reason to click. Set in the
                  panel's accent so it reads as the loudest thing here. */}
              <p className="mt-3 font-display text-5xl text-panel-accent">
                {entry.startingAt}
              </p>
            </div>

            <div className="mt-8">
              <ButtonLink
                href="/quote"
                size="lg"
                className="border-panel-ink bg-panel-ink text-panel hover:bg-panel-accent"
              >
                Estimate my home
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
