import { Reveal } from "@/components/ui/Reveal";

/** Shared page intro. Keeps vertical rhythm identical across inner pages. */
export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="container-page pt-32 pb-14 md:pt-44 md:pb-20">
      <Reveal className="max-w-3xl">
        <p className="label-eyebrow">{eyebrow}</p>
        <h1 className="mt-5 font-display text-[clamp(2.25rem,5.5vw,4rem)] leading-[1.06] text-ink">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            {intro}
          </p>
        )}
      </Reveal>
    </header>
  );
}
