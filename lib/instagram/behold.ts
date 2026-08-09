import type { InstagramPost } from "./provider";

/**
 * Behold.so implementation.
 *
 * Why Behold rather than calling Meta directly: the direct Graph API needs a
 * 60-day access token refreshed by a scheduled job. When that job silently
 * fails — and eventually it does — the feed goes blank and nobody notices for
 * weeks. Behold owns token refresh permanently.
 *
 * We use their JSON API and render the results with our own markup. No iframe,
 * no third-party script, no Behold branding, no styling compromise.
 *
 * SETUP
 *  1. Create a free feed at https://behold.so (needs an IG Business/Creator account)
 *  2. Copy the feed ID
 *  3. Set BEHOLD_FEED_ID in .env.local (and in Vercel project settings)
 */

const FEED_ID = process.env.BEHOLD_FEED_ID;

/**
 * Behold has shipped more than one response shape (a bare array in earlier
 * versions, `{ posts: [...] }` in current ones) and individual fields are
 * optional. Rather than trust a fixed schema, we narrow defensively — a
 * provider-side format change should degrade to the fallback, not throw.
 */
interface BeholdPost {
  id?: string;
  permalink?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  mediaType?: string;
  caption?: string;
  prunedCaption?: string;
  /** Instagram's own description, when the poster wrote one. Better alt text
      than a marketing caption — see normalise(). */
  altText?: string;
  timestamp?: string;
  sizes?: {
    small?: { mediaUrl?: string };
    medium?: { mediaUrl?: string };
    large?: { mediaUrl?: string };
  };
}

export async function fetchBeholdPosts(limit: number): Promise<InstagramPost[]> {
  if (!FEED_ID) {
    // Not an error — the site simply runs on curated images until this is set.
    return [];
  }

  const res = await fetch(`https://feeds.behold.so/${FEED_ID}`, {
    // Cached and revalidated hourly. The studio posts a few times a week, so
    // hitting the provider on every request would be pure waste.
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Behold responded ${res.status}`);
  }

  const data: unknown = await res.json();

  const raw: BeholdPost[] = Array.isArray(data)
    ? data
    : Array.isArray((data as { posts?: unknown }).posts)
      ? ((data as { posts: BeholdPost[] }).posts)
      : [];

  return raw
    .map(normalise)
    .filter((post): post is InstagramPost => post !== null)
    .slice(0, limit);
}

function normalise(post: BeholdPost): InstagramPost | null {
  const isVideo = post.mediaType === "VIDEO";

  /*
    BEHOLD'S OWN COPIES FIRST — this ordering is the whole point.

    Meta signs every cdninstagram.com URL with an expiry (the `oe` parameter),
    typically days out. Behold re-hosts each image on its own CDN with no
    expiry. An earlier version preferred `thumbnailUrl` for videos, which meant
    every Reel in the grid pointed at a signed URL that would 403 once it aged
    out — and Reels are most of a feed like this one, so the section would have
    quietly emptied itself.

    `medium` is 700px on its longest edge, against a tile that renders at ~400.
    The fallbacks only matter if Behold ever stops emitting `sizes`; note that
    for a video `mediaUrl` is an .mp4, so it is never a valid last resort.
  */
  const imageUrl =
    post.sizes?.medium?.mediaUrl ??
    post.sizes?.large?.mediaUrl ??
    post.sizes?.small?.mediaUrl ??
    (isVideo ? post.thumbnailUrl : post.mediaUrl);

  // A post without an image or a link is not renderable — drop it rather than
  // emitting a broken tile.
  if (!imageUrl || !post.permalink || !post.id) return null;

  return {
    id: post.id,
    permalink: post.permalink,
    imageUrl,
    caption: post.prunedCaption ?? post.caption,
    // Passed through separately from the caption because they are different
    // things: altText describes the image, a caption sells it. The tile
    // prefers this and only falls back to the caption.
    altText: post.altText,
    timestamp: post.timestamp,
    isVideo,
  };
}
