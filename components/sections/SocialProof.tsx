import { Reveal } from "@/components/ui/Reveal";
import { VideoFacade } from "@/components/ui/VideoFacade";
import { channelFilms, instagramUrl, siteConfig } from "@/lib/site-config";

/**
 * Social proof that is actually true.
 *
 * The written testimonials in lib/content.ts are deliberately empty and the
 * section above renders nothing until real, attributed quotes exist. That
 * rule is right, but it left the homepage with no proof at all between the
 * price teaser and the address.
 *
 * This fills the gap with the only evidence that needs no invention: work the
 * studio has already published under its own name. The film is verified as
 * belonging to the studio's channel, and the Instagram feed further down the
 * page is live client work pulled from the real account.
 *
 * Renders the film column only when a verified film exists, so an unverified
 * or removed video degrades to a plain "follow the work" band rather than an
 * empty frame.
 */
export function SocialProof() {
  const [film] = channelFilms;

  return (
    <section className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-14">
          <Reveal className={film ? "md:col-span-5" : "md:col-span-12"}>
            <p className="label-eyebrow">See the work</p>
            <h2 className="mt-5 font-display text-3xl leading-tight text-ink md:text-4xl">
              Judge us on what we have already built.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-muted">
              Not renders of homes that do not exist. Our factory floor, our
              joinery and finished rooms in real Bengaluru flats — posted as we
              go, on our own channels.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center border-b border-accent-soft pb-0.5 label-caps text-ink transition-colors hover:text-accent"
              >
                @{siteConfig.social.instagram}
              </a>

              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center border-b border-accent-soft pb-0.5 label-caps text-ink transition-colors hover:text-accent"
              >
                Watch on YouTube
              </a>
            </div>
          </Reveal>

          {film && (
            <Reveal delay={0.06} className="md:col-span-7">
              <VideoFacade video={film} />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
