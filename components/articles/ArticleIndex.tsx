"use client";

import { useState } from "react";
import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
// From article-types, not articles: this is a client component, and
// lib/articles.ts reaches for node:fs.
import { type Article, formatArticleDate } from "@/lib/article-types";
import { cn } from "@/lib/utils";

/**
 * Listing grid with a tag filter.
 *
 * The filter is client-side over an already-loaded list rather than a set of
 * routed pages: these libraries hold tens of articles, not thousands, and a
 * round trip per tag would be slower and worse on a phone. The full list is
 * rendered server-side first, so crawlers and no-JS visitors see everything.
 */
export function ArticleIndex({
  articles,
  tags,
}: {
  articles: Article[];
  tags: string[];
}) {
  const [active, setActive] = useState<string>("All");

  const visible =
    active === "All" ? articles : articles.filter((a) => a.tag === active);

  return (
    <>
      {tags.length > 1 && (
        <div
          className="flex flex-wrap gap-2 border-b border-line pb-8"
          role="group"
          aria-label="Filter by topic"
        >
          {["All", ...tags].map((tag) => {
            const selected = tag === active;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActive(tag)}
                aria-pressed={selected}
                className={cn(
                  "min-h-11 cursor-pointer rounded-xs border px-5 py-2.5",
                  "label-caps",
                  "transition-colors duration-200",
                  selected
                    ? "border-cta-bg bg-cta-bg text-cta-ink"
                    : "border-line-strong text-ink hover:border-ink/60",
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="py-16 text-sm text-ink-muted">
          Nothing here yet — more is on the way.
        </p>
      ) : (
        <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((article, i) => (
            <Reveal as="li" key={article.href} delay={(i % 3) * 0.06}>
              <Link href={article.href} className="group block">
                <div className="overflow-hidden">
                  <MediaFrame
                    src={article.image}
                    alt={article.image ? article.title : undefined}
                    ratio="3/2"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    caption={article.tag}
                    className="transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.02]"
                  />
                </div>

                <p className="label-eyebrow mt-6">{article.tag}</p>

                <h2 className="mt-3 font-display text-2xl leading-snug text-ink transition-colors duration-200 group-hover:text-accent">
                  {article.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {article.description}
                </p>

                <p className="mt-4 text-xs text-ink-muted">
                  <time dateTime={article.date}>
                    {formatArticleDate(article.date)}
                  </time>
                  {article.draft && (
                    <span className="ml-3 text-accent">Draft</span>
                  )}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      )}
    </>
  );
}
