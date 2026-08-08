import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { VideoFacade } from "@/components/ui/VideoFacade";
import { walkthroughVideos } from "@/lib/site-config";

/**
 * 3D and walkthrough proof.
 *
 * The hardest thing to sell in interiors is a home that does not exist yet.
 * This section exists to close that gap — showing the design before it is
 * built is the single most effective way to remove the "what if it looks
 * wrong" objection.
 *
 * Renders NOTHING while `walkthroughVideos` is empty, so an unfinished
 * section never ships as a gap on the homepage.
 */
export function Walkthrough() {
  if (walkthroughVideos.length === 0) return null;

  const [lead, ...rest] = walkthroughVideos;

  return (
    <section className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <p className="label-eyebrow">See it first</p>
            <h2 className="mt-5 font-display text-3xl leading-tight text-ink md:text-4xl">
              Walk through your home before we build it.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted">
              You see the real thing in 3D — the actual materials, the actual
              light, from the actual floor plan. Changes happen on screen, where
              they cost nothing, rather than on site, where they cost a great
              deal.
            </p>

            <div className="mt-8">
              <ButtonLink href="/consultation" variant="outline">
                Book a walkthrough
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="md:col-span-7">
            <VideoFacade video={lead} />
          </Reveal>
        </div>

        {rest.length > 0 && (
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {rest.slice(0, 3).map((video, i) => (
              <Reveal as="li" key={video.id} delay={i * 0.06}>
                <VideoFacade video={video} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
