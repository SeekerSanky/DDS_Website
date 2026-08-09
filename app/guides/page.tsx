import type { Metadata } from "next";
import Link from "next/link";
import { ArticleIndex } from "@/components/articles/ArticleIndex";
import { GuideBrief } from "@/components/guides/GuideBrief";
import { PageHeader } from "@/components/layout/PageHeader";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { getArticles, getTags } from "@/lib/articles";
import {
  costGuide,
  guidesIntro,
  materialsGuide,
  processDiagram,
  processGuide,
  timelineGuide,
} from "@/lib/guides";
import { packages, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Guides",
  description: `Straight answers on interior design cost, timelines, materials and process from ${siteConfig.name} — starting prices, stage-by-stage durations and how we build.`,
};

export default async function GuidesPage() {
  const [articles, tags] = await Promise.all([
    getArticles("guides"),
    getTags("guides"),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Guides"
        title="The things worth knowing first."
        intro={guidesIntro}
      />

      <section className="container-page">
        <Reveal>
          <figure className="mx-auto max-w-3xl">
            {/* Links to the original file: the graphic carries fine print that
                no responsive width will make comfortable on a phone. */}
            <a
              href={processDiagram.src}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-line transition-colors hover:border-line-strong"
            >
              <MediaFrame
                src={processDiagram.src}
                alt={processDiagram.alt}
                ratio="1/1"
                sizes="(max-width: 768px) 100vw, 48rem"
                // First content image on the page and the likely LCP element.
                // /guides is an ad landing page, so lazy-loading it would be
                // deferring the exact pixels the visitor is waiting on.
                priority
              />
            </a>
            <figcaption className="mt-4 text-xs text-ink-muted">
              {processDiagram.caption}
            </figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="container-page py-20 md:py-28">
        <div className="grid gap-20 md:gap-28">
          <GuideBrief index={1} id={costGuide.id} title={costGuide.title}>
            <p className="text-base leading-relaxed text-ink-muted">
              {costGuide.lede}
            </p>

            {/* Read from `packages`, the same figures the quote estimator is
                anchored to — see the warning in lib/guides.ts. */}
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {packages.map((pkg) => (
                <li key={pkg.size} className="border border-line p-6">
                  <p className="label-caps text-ink-muted">{pkg.size}</p>
                  <p className="mt-3 font-display text-3xl text-ink">
                    {pkg.startingAt}
                    <span className="ml-2 label-caps text-ink-muted">
                      onwards
                    </span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {pkg.summary}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-base leading-relaxed text-ink-muted">
              {costGuide.closing}
            </p>

            <Link
              href="/quote"
              className="mt-6 inline-flex min-h-11 items-center border-b border-accent-soft pb-0.5 label-caps text-ink transition-colors hover:text-accent"
            >
              Estimate your home
            </Link>
          </GuideBrief>

          <GuideBrief
            index={2}
            id={timelineGuide.id}
            title={timelineGuide.title}
          >
            <p className="text-base leading-relaxed text-ink-muted">
              {timelineGuide.lede}
            </p>

            <ol className="mt-8">
              {timelineGuide.stages.map((stage) => (
                <li
                  key={stage.stage}
                  className="flex items-baseline justify-between gap-6 border-t border-line py-4"
                >
                  <span className="text-sm text-ink">{stage.stage}</span>
                  <span className="label-caps whitespace-nowrap text-ink-muted tabular-nums">
                    {stage.days}
                  </span>
                </li>
              ))}
            </ol>

            {/* The commitment, set apart from the stages it does not equal. */}
            <div className="mt-6 flex items-baseline justify-between gap-6 border-t-2 border-line-strong pt-5">
              <span className="label-caps text-ink">End to end</span>
              <span className="font-display text-2xl text-accent tabular-nums">
                {timelineGuide.total}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-ink-muted">
              {timelineGuide.note}
            </p>
          </GuideBrief>

          <GuideBrief
            index={3}
            id={materialsGuide.id}
            title={materialsGuide.title}
          >
            <p className="text-base leading-relaxed text-ink-muted">
              {materialsGuide.lede}
            </p>
          </GuideBrief>

          <GuideBrief index={4} id={processGuide.id} title={processGuide.title}>
            <p className="text-base leading-relaxed text-ink-muted">
              {processGuide.lede}
            </p>

            <dl className="mt-10 grid gap-7">
              {processGuide.phases.map((phase) => (
                <div key={phase.title} className="border-t border-line pt-5">
                  <dt className="label-caps text-ink">{phase.title}</dt>
                  <dd className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {phase.body}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href="/experience-centre"
              className="mt-8 inline-flex min-h-11 items-center border-b border-accent-soft pb-0.5 label-caps text-ink transition-colors hover:text-accent"
            >
              Visit the experience centre
            </Link>
          </GuideBrief>
        </div>
      </section>

      {/*
        The MDX library. Every article in content/guides is still `draft: true`,
        so this whole block — heading included — stays out of production until
        one is published, rather than leaving a heading above an empty state.
      */}
      {articles.length > 0 && (
        <section className="border-t border-line py-20 md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="label-eyebrow">More reading</p>
              <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink md:text-4xl">
                The longer answers.
              </h2>
            </Reveal>

            <div className="mt-12">
              <ArticleIndex articles={articles} tags={tags} />
            </div>
          </div>
        </section>
      )}

      <ConsultationCta />
    </>
  );
}
