/**
 * ─────────────────────────────────────────────────────────────
 *  INSTAGRAM PROVIDER — THE SWAP POINT
 *
 *  Every consumer imports `getRecentPosts` from this file and nothing else.
 *  Changing provider (Behold → direct Meta Graph API → anything) means
 *  editing this one file. No call site changes.
 *
 *  Context: Instagram's Basic Display API was permanently shut down on
 *  4 Dec 2024. Every remaining path requires an Instagram Business or
 *  Creator account.
 * ─────────────────────────────────────────────────────────────
 */

import { fetchBeholdPosts } from "./behold";

export interface InstagramPost {
  id: string;
  permalink: string;
  imageUrl: string;
  caption?: string;
  /** A real description of the image, when the poster supplied one. */
  altText?: string;
  timestamp?: string;
  isVideo: boolean;
}

/**
 * Fetch the latest posts. Server-side only — the feed ID never reaches the
 * browser.
 *
 * NEVER THROWS. Any failure (network, bad ID, schema change, rate limit)
 * resolves to an empty array, and the UI falls back to curated images. A
 * broken third party must never be able to break the page.
 */
export async function getRecentPosts(limit = 8): Promise<InstagramPost[]> {
  try {
    const posts = await fetchBeholdPosts(limit);
    return posts.slice(0, limit);
  } catch (error) {
    // Logged, not thrown — surfaces in Vercel logs without taking the page down.
    console.error("[instagram] feed unavailable, using fallback:", error);
    return [];
  }
}
