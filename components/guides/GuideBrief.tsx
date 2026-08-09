import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

/**
 * One numbered section of the guides briefing.
 *
 * Number and heading sit in their own column so the four sections scan as a
 * sequence rather than as four unrelated essays. The body is `children`
 * because each section carries a different kind of evidence beneath its
 * prose — price cards, a stage list, named phases — and forcing those into a
 * single data shape would cost more than it saved.
 */
export function GuideBrief({
  index,
  id,
  title,
  children,
}: {
  index: number;
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article
      id={id}
      className="scroll-mt-28 grid gap-6 md:grid-cols-12 md:gap-14"
    >
      <Reveal className="md:col-span-4">
        {/* Decorative: the sequence is already conveyed by the heading order,
            and "zero one" read aloud before every heading is just noise. */}
        <p
          aria-hidden="true"
          className="font-display text-2xl text-accent tabular-nums"
        >
          {String(index).padStart(2, "0")}
        </p>

        <h2 className="mt-3 font-display text-3xl leading-tight text-ink md:text-4xl">
          {title}
        </h2>
      </Reveal>

      <Reveal delay={0.06} className="md:col-span-7 md:col-start-6">
        {children}
      </Reveal>
    </article>
  );
}
