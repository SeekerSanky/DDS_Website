import { Reveal } from "@/components/ui/Reveal";

/**
 * One quiet paragraph, deliberately alone on the page.
 *
 * The whitespace around it is the point — it is the first moment the site
 * asks the visitor to slow down.
 */
export function Positioning() {
  return (
    <section className="container-page py-24 md:py-40">
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="label-eyebrow">Our belief</p>
        <p className="mt-8 font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.3] text-ink">
          A home should not announce what it cost. It should hold light well,
          age gracefully, and feel unmistakably like the people inside it.
        </p>
      </Reveal>
    </section>
  );
}
