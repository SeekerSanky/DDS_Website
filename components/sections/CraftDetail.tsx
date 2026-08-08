import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { craftDetails } from "@/lib/content";

/**
 * Where craftsmanship is actually proven.
 *
 * Wide shots sell a look; macro detail shots sell the making. Set on the
 * darker surface tone so it reads as a deliberate pause in the page.
 */
export function CraftDetail() {
  return (
    <section className="bg-surface py-24 md:py-40">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="label-eyebrow">The craft</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.1] text-ink">
            The parts you only notice
            <br className="hidden sm:block" /> after you move in.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {craftDetails.map((detail, i) => (
            <Reveal key={detail.title} delay={i * 0.08}>
              <MediaFrame
                src={detail.image}
                alt={detail.alt}
                ratio="4/5"
                sizes="(max-width: 768px) 100vw, 30vw"
                caption={`${detail.title} — detail`}
                className="bg-bg"
              />
              <h3 className="mt-6 font-display text-2xl text-ink">
                {detail.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {detail.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
