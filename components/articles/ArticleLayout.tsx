import Link from "next/link";
import type { ComponentType } from "react";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { type Article, formatArticleDate, libraries } from "@/lib/articles";

/**
 * Shared article shell for both libraries.
 *
 * Design ideas and guides differ in what they say, not in how they read, so
 * they share one layout. If they ever need to diverge, this is the single
 * place to branch.
 */
export function ArticleLayout({
  article,
  Body,
  related,
}: {
  article: Article;
  Body: ComponentType;
  related: Article[];
}) {
  const library = libraries[article.library];

  return (
    <>
      <header className="container-page pt-32 pb-12 md:pt-44 md:pb-16">
        <Reveal className="max-w-3xl">
          <Link
            href={library.basePath}
            className="label-eyebrow transition-colors duration-200 hover:text-accent"
          >
            ← {library.label}
          </Link>

          <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] text-ink">
            {article.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            {article.description}
          </p>

          <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted">
            <span className="tracking-[0.12em] uppercase">{article.tag}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.date}>
              {formatArticleDate(article.date)}
            </time>
            {article.draft && (
              <>
                <span aria-hidden="true">·</span>
                {/* Visible only in development — see getArticles(). */}
                <span className="text-accent">Draft — not published</span>
              </>
            )}
          </p>
        </Reveal>
      </header>

      <div className="container-page">
        <Reveal>
          <MediaFrame
            src={article.image}
            alt={article.image ? article.title : undefined}
            ratio="21/9"
            sizes="100vw"
            caption={article.tag}
          />
        </Reveal>
      </div>

      {/* ~68ch measure. Long-form body copy is unreadable at full container width. */}
      <article className="container-page py-16 md:py-24">
        <div className="max-w-[68ch]">
          <Body />
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line py-20 md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="label-eyebrow">Keep reading</p>
            </Reveal>

            <ul className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
              {related.map((item, i) => (
                <Reveal as="li" key={item.href} delay={i * 0.06}>
                  <Link href={item.href} className="group block border-t border-line pt-5">
                    <p className="label-eyebrow">{item.tag}</p>
                    <h3 className="mt-3 font-display text-xl leading-snug text-ink transition-colors duration-200 group-hover:text-accent">
                      {item.title}
                    </h3>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ConsultationCta />
    </>
  );
}
