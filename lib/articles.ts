import "server-only";

import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import {
  type Article,
  type ArticleMeta,
  type LibraryId,
  libraries,
} from "@/lib/article-types";

/**
 * ─────────────────────────────────────────────────────────────
 *  ARTICLE LOADING — server only
 *
 *  Two libraries, one mechanism. Dropping a `.mdx` file into
 *  `content/design-ideas/` or `content/guides/` publishes it: the listing
 *  page, the tag filter, the sitemap and `generateStaticParams` all read
 *  from here.
 *
 *  `@next/mdx` does not support YAML frontmatter. Rather than pulling in
 *  remark-frontmatter and remark-mdx-frontmatter for it, each article uses
 *  the documented alternative and exports a `meta` object — see the seed
 *  articles for the shape.
 *
 *  `server-only` is imported at the top on purpose: this module touches
 *  `node:fs`, and importing it from a client component is a build error worth
 *  getting immediately and by name. Pure types and formatters that clients DO
 *  need live in lib/article-types.ts.
 * ─────────────────────────────────────────────────────────────
 */

export {
  libraries,
  formatArticleDate,
  type Article,
  type ArticleMeta,
  type LibraryId,
} from "@/lib/article-types";

const CONTENT_ROOT = path.join(process.cwd(), "content");

/** Slugs on disk, sorted for stable build output. */
export function articleSlugs(library: LibraryId): string[] {
  const dir = path.join(CONTENT_ROOT, libraries[library].dir);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
    .sort();
}

type ArticleModule = {
  default: ComponentType;
  meta: ArticleMeta;
};

/**
 * Loads one article's module.
 *
 * The relative template literal is deliberate — it lets the bundler build a
 * context over `content/`, which a path alias would not.
 */
async function loadModule(
  library: LibraryId,
  slug: string,
): Promise<ArticleModule | null> {
  try {
    return (await import(
      `../content/${libraries[library].dir}/${slug}.mdx`
    )) as ArticleModule;
  } catch {
    return null;
  }
}

/** Metadata plus the renderable body, for an article page. */
export async function getArticle(
  library: LibraryId,
  slug: string,
): Promise<(Article & { Body: ComponentType }) | null> {
  const mod = await loadModule(library, slug);
  if (!mod?.meta) return null;

  return {
    ...mod.meta,
    slug,
    library,
    href: `${libraries[library].basePath}/${slug}`,
    Body: mod.default,
  };
}

/**
 * Every article in a library, newest first.
 *
 * Drafts are filtered out of production builds so unfinished seed content can
 * live in the repo without ever being served as if it were finished.
 */
export async function getArticles(library: LibraryId): Promise<Article[]> {
  const loaded = await Promise.all(
    articleSlugs(library).map(async (slug) => {
      const mod = await loadModule(library, slug);
      if (!mod?.meta) return null;

      return {
        ...mod.meta,
        slug,
        library,
        href: `${libraries[library].basePath}/${slug}`,
      } satisfies Article;
    }),
  );

  return loaded
    .filter((a): a is Article => a !== null)
    .filter((a) => !a.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Distinct tags present in a library, for the filter row. */
export async function getTags(library: LibraryId): Promise<string[]> {
  const articles = await getArticles(library);
  return [...new Set(articles.map((a) => a.tag))].sort();
}

/** Published articles across both libraries — used by the sitemap. */
export async function getAllArticles(): Promise<Article[]> {
  const lists = await Promise.all(
    (Object.keys(libraries) as LibraryId[]).map(getArticles),
  );
  return lists.flat();
}
