/**
 * Pure article types and helpers — no filesystem, no Node built-ins.
 *
 * This module exists so client components (the listing filter, article cards)
 * can use `Article` and `formatArticleDate` without dragging `node:fs` into
 * the browser bundle. `lib/articles.ts` holds everything that reads from disk
 * and is server-only.
 */

export const libraries = {
  "design-ideas": {
    dir: "design-ideas",
    label: "Design ideas",
    /** Room-led inspiration. Short, visual, high-intent. */
    basePath: "/design-ideas",
  },
  guides: {
    dir: "guides",
    label: "Guides",
    /** Longer advice pieces — process, budgeting, materials. */
    basePath: "/guides",
  },
} as const;

export type LibraryId = keyof typeof libraries;

export interface ArticleMeta {
  title: string;
  /** Shown on cards and used as the meta description. Keep under ~160 chars. */
  description: string;
  /** ISO date, e.g. "2026-08-05". Drives ordering and `lastModified`. */
  date: string;
  /** Room or theme, e.g. "Kitchen". Powers the filter on the listing page. */
  tag: string;
  /** Optional hero; MediaFrame falls back to a placeholder when absent. */
  image?: string;
  /**
   * Marks seed content written to hold the layout. Draft articles are hidden
   * in production but visible in development — the same approach the
   * testimonials in lib/content.ts take toward unverified content.
   */
  draft?: boolean;
}

export interface Article extends ArticleMeta {
  slug: string;
  library: LibraryId;
  href: string;
}

export function formatArticleDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
