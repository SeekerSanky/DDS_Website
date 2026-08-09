import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import type { LocationVideo } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * A self-hosted walkthrough film, paired with whatever the page wants beside
 * it. This component owns the player and the two-column rhythm only — the
 * copy in the right-hand column is passed in as `children`, because the film
 * and the argument next to it are edited independently.
 *
 * Three things the player deliberately does NOT do:
 *
 *  - **No autoplay.** The file has an audio track and runs 42 seconds. Sound
 *    starting on scroll is the single most-hated pattern on a phone.
 *
 *  - **No preload.** `preload="none"` means the browser fetches the poster
 *    (~110 KB) and nothing else until the visitor presses play. The film
 *    itself is 14 MB, which is a real cost on the mobile networks
 *    next.config.ts tunes image formats for — it should only ever be paid by
 *    someone who asked for it. This matters more now the film sits above the
 *    fold than it did when it sat near the bottom of the page.
 *
 *  - **No custom controls.** Native `controls` gives keyboard access,
 *    captions, AirPlay and picture-in-picture for free, and the poster
 *    attribute already provides the facade behaviour VideoFacade has to build
 *    by hand for YouTube.
 *
 * The 9/16 films are shot as a stacked triptych — three landscape panels in
 * one portrait frame — so the column is capped at a width where each panel is
 * still large enough to read, rather than filling the grid.
 *
 * Columns align to the top, not the centre: the copy beside the film is a
 * list of varying length, and centring it against a 740px-tall player leaves
 * the first item floating in the middle of nowhere.
 */
export function StudioVideo({
  video,
  children,
  className,
}: {
  video: LocationVideo;
  children: ReactNode;
  className?: string;
}) {
  const isPortrait = video.aspect === "9/16";

  return (
    <div
      className={cn(
        "grid items-start gap-12 md:grid-cols-12 md:gap-14",
        className,
      )}
    >
      <Reveal className={isPortrait ? "md:col-span-5" : "md:col-span-12"}>
        <div
          className={cn(
            "w-full overflow-hidden border border-line bg-teal",
            isPortrait ? "mx-auto max-w-[26rem] aspect-9/16" : "aspect-video",
          )}
        >
          <video
            src={video.src}
            poster={video.poster}
            controls
            preload="none"
            playsInline
            className="size-full object-cover"
          >
            {/* Reached only if the browser cannot play H.264 at all. */}
            <a href={video.src}>Download the film</a>
          </video>
        </div>
      </Reveal>

      <Reveal
        delay={0.06}
        className={isPortrait ? "md:col-span-6 md:col-start-7" : "md:col-span-12"}
      >
        {children}
      </Reveal>
    </div>
  );
}
