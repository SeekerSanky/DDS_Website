import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import type { RoomStudy as RoomStudyData } from "@/lib/design-ideas";
import { cn } from "@/lib/utils";

/**
 * One finished room, written up.
 *
 * Studies alternate sides down the page so the eye has somewhere to go on a
 * long index. The alternation is presentation only — on mobile every study
 * collapses to image-then-text, because reading order should not depend on
 * which side a photograph happened to land.
 *
 * The four points are a `<dl>`: each label genuinely names its paragraph, and
 * marking that up honestly gives screen readers the pairing for free.
 */
export function RoomStudy({
  study,
  flipped = false,
}: {
  study: RoomStudyData;
  flipped?: boolean;
}) {
  return (
    <article id={study.id} className="scroll-mt-28">
      <div className="grid items-start gap-10 md:grid-cols-12 md:gap-14">
        {/*
          Both children are placed explicitly rather than left to auto-flow:
          with only one of them positioned, the other lands wherever the
          auto-placement algorithm decides, which is a row lower as often as
          not. Below `md` there are no columns, so DOM order (image, then
          text) governs and the flip is invisible.
        */}
        <Reveal
          className={cn(
            "md:col-span-6 md:row-start-1",
            flipped ? "md:col-start-7" : "md:col-start-1",
          )}
        >
          <MediaFrame
            src={study.image}
            alt={study.alt}
            ratio="1/1"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </Reveal>

        <Reveal
          delay={0.06}
          className={cn(
            "md:col-span-6 md:row-start-1",
            flipped ? "md:col-start-1" : "md:col-start-7",
          )}
        >
          <p className="label-eyebrow">{study.room}</p>

          <h2 className="mt-5 font-display text-3xl leading-tight text-ink md:text-4xl">
            {study.title}
          </h2>

          <p className="mt-4 text-sm text-accent">{study.project}</p>

          <p className="mt-6 text-base leading-relaxed text-ink-muted">
            {study.intro}
          </p>

          <dl className="mt-10 grid gap-7">
            {study.points.map((point) => (
              <div key={point.label} className="border-t border-line pt-5">
                <dt className="label-caps text-ink">{point.label}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {point.body}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </article>
  );
}
