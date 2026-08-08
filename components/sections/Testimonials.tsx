import { Reveal } from "@/components/ui/Reveal";
import { placeholderTestimonials, testimonials } from "@/lib/content";

/**
 * Renders nothing in production until real testimonials exist.
 *
 * Inventing social proof is not on the table: it misleads customers, and if it
 * ever feeds review schema it becomes a Google penalty as well. An absent
 * section costs far less than a fabricated one.
 *
 * In development the placeholder set stands in, so the layout can be designed
 * now — but it is fenced behind NODE_ENV and cannot be built into a production
 * bundle. To ship this section, put real quotes in `testimonials`.
 */
export function Testimonials() {
  const isDev = process.env.NODE_ENV === "development";
  const hasReal = testimonials.length > 0;
  const usingPlaceholders = !hasReal && isDev;

  const items = hasReal
    ? testimonials
    : usingPlaceholders
      ? placeholderTestimonials
      : [];

  if (items.length === 0) return null;

  return (
    <section className="bg-surface py-24 md:py-40">
      <div className="container-page">
        {usingPlaceholders && (
          <div className="mb-12 border border-dashed border-accent-soft/50 p-5 text-center">
            <p className="label-eyebrow">Placeholder — not shown in production</p>
            <p className="mt-2 text-sm text-ink-muted">
              Replace with real, attributed client quotes in{" "}
              <code className="text-accent">testimonials</code> in{" "}
              <code className="text-accent">lib/content.ts</code>. Until
              then this whole section is absent from the live site.
            </p>
          </div>
        )}

        <Reveal>
          <p className="label-eyebrow text-center">In their words</p>
        </Reveal>

        <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {items.map((t, i) => (
            <Reveal as="li" key={t.author} delay={i * 0.08}>
              <figure>
                <blockquote className="font-display text-xl leading-[1.45] text-ink md:text-[1.4rem]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 label-caps text-ink-muted">
                  {t.author}
                  <span className="mt-1 block text-accent">{t.detail}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
