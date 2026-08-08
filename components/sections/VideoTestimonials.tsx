import { Reveal } from "@/components/ui/Reveal";
import { VideoFacade } from "@/components/ui/VideoFacade";
import { testimonialVideos } from "@/lib/site-config";

/**
 * Filmed client testimonials.
 *
 * A client saying it on camera in their own finished home carries weight no
 * written quote can. It is also unfakeable, which is the point.
 *
 * Renders NOTHING while `testimonialVideos` is empty — the same rule the
 * written testimonials follow in lib/content.ts. Never invent social proof.
 */
export function VideoTestimonials() {
  if (testimonialVideos.length === 0) return null;

  return (
    <section className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <p className="label-eyebrow">In their own words</p>
          <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink md:text-4xl">
            Clients, in their finished homes.
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonialVideos.map((video, i) => (
            <Reveal as="li" key={video.id} delay={(i % 3) * 0.06}>
              <VideoFacade video={video} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
