"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { VideoRef } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * Lazy YouTube facade.
 *
 * A YouTube `<iframe>` costs roughly half a megabyte and a dozen requests
 * BEFORE anyone presses play, and it sets third-party cookies on arrival.
 * Embedding several on a homepage aimed at Indian mobile networks — the exact
 * networks next.config.ts tunes image formats for — would undo that work.
 *
 * So this renders the poster frame and swaps in the real iframe on click.
 * Nothing from youtube.com loads until the visitor asks for it.
 *
 * Two details worth keeping:
 *  - `youtube-nocookie.com` for the embed, so no tracking cookie is set even
 *    after playing.
 *  - `i.ytimg.com` for the poster, which is why that host is allowed in
 *    next.config.ts. `maxresdefault` is not guaranteed to exist for every
 *    video; `hqdefault` always does.
 */
export function VideoFacade({
  video,
  className,
  priority = false,
}: {
  video: VideoRef;
  className?: string;
  priority?: boolean;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden bg-teal",
        className,
      )}
    >
      {playing ? (
        <iframe
          // autoplay is correct here: the visitor just clicked play.
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 size-full cursor-pointer"
          aria-label={`Play video: ${video.title}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
            alt=""
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.02]"
          />

          {/* Scrim: the play mark and caption must stay legible over any frame. */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-teal/80 via-teal/20 to-teal/10"
          />

          <span
            aria-hidden="true"
            className={cn(
              "absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2",
              "items-center justify-center rounded-full border border-ivory/40 bg-ivory/10 backdrop-blur-sm",
              "transition-colors duration-300 group-hover:bg-ivory/25",
            )}
          >
            <Play className="ml-1 size-6 fill-ivory text-ivory" />
          </span>

          <span className="absolute inset-x-0 bottom-0 p-6 text-left">
            <span className="block font-display text-xl text-ivory">
              {video.title}
            </span>
            {video.detail && (
              <span className="mt-1 block label-caps text-on-dark-muted">
                {video.detail}
              </span>
            )}
          </span>
        </button>
      )}
    </div>
  );
}
