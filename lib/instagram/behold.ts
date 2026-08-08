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
  timestamp?: string;
  sizes?: {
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

  // Videos expose a poster frame; still images do not. Prefer a sized variant
  // over the full-resolution original — these render at most ~400px wide.
  const imageUrl =
    (isVideo ? post.thumbnailUrl : undefined) ??
    post.sizes?.medium?.mediaUrl ??
    post.sizes?.large?.mediaUrl ??
    post.mediaUrl;

  // A post without an image or a link is not renderable — drop it rather than
  // emitting a broken tile.
  if (!imageUrl || !post.permalink || !post.id) return null;

  return {
    id: post.id,
    permalink: post.permalink,
    imageUrl,
    caption: post.prunedCaption ?? post.caption,
    timestamp: post.timestamp,
    isVideo,
  };
}
