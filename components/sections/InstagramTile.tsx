"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import type { InstagramPost } from "@/lib/instagram/provider";
import { trackEvent } from "@/lib/analytics";

/**
 * A single feed tile. Client-side only because it reports a conversion event —
 * the grid itself stays a server component.
 */
export function InstagramTile({ post }: { post: InstagramPost }) {
  // Prefer a real description if the post carries one. Otherwise fall back to a
  // truncated caption — Instagram captions run long and are mostly marketing
  // copy and hashtags, so dumping a whole one into a screen reader is worse
  // than saying less.
  const alt = post.altText
    ? post.altText
    : post.caption
      ? `Instagram post: ${post.caption.slice(0, 110)}`
      : "Instagram post";

  return (
    <a
      href={post.permalink}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("instagram_click", { post_id: post.id })}
      className="group relative block aspect-square overflow-hidden bg-surface"
    >
      <Image
        src={post.imageUrl}
        alt={alt}
        fill
        // Must track the grid in InstagramStrip: 2-up below sm, 3-up above.
        // An overstated hint here silently downloads a larger file than the
        // tile can ever show.
        sizes="(max-width: 640px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-105"
      />

      {/* Hover wash — subtle, and paired with a focus-visible state so keyboard
          users get the same affordance. */}
      <span
        className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/15 group-focus-visible:bg-ink/15"
        aria-hidden="true"
      />

      {post.isVideo && (
        <span
          className="absolute bottom-2 right-2 flex size-7 items-center justify-center rounded-full bg-teal/70 text-ivory"
          aria-hidden="true"
        >
          <Play size={12} fill="currentColor" />
        </span>
      )}
    </a>
  );
}
