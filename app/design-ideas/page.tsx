import type { Metadata } from "next";
import { ArticleIndex } from "@/components/articles/ArticleIndex";
import { RoomStudy } from "@/components/design-ideas/RoomStudy";
import { PageHeader } from "@/components/layout/PageHeader";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { Reveal } from "@/components/ui/Reveal";
import { getArticles, getTags } from "@/lib/articles";
import { roomStudies } from "@/lib/design-ideas";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Design ideas",
  description: `Room-by-room interior design ideas from ${siteConfig.name} — kitchens, wardrobes, living rooms and more, drawn from homes we have actually built in Bengaluru.`,
};

export default async function DesignIdeasPage() {
  const [articles, tags] = await Promise.all([
    getArticles("design-ideas"),
    getTags("design-ideas"),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Design ideas"
        title="Insights from real Bengaluru homes."
        intro="Good design is about more than how a room looks — it is about how much better the space makes an ordinary day. After 800+ homes across Bengaluru we have a fair idea of what lifts a room from good to remarkable. Below is the room-by-room version: our thinking, what worked, and how building in our own factory makes it possible."
      />

      <section className="container-page pb-24 md:pb-32">
        <div className="grid gap-20 md:gap-28">
          {roomStudies.map((study, i) => (
            <RoomStudy key={study.id} study={study} flipped={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/*
        The MDX library below. Every article in content/design-ideas is still
        `draft: true`, so in production this renders its own empty state — the
        heading is deliberately outside ArticleIndex so it can be hidden with
        it, rather than left stranded above nothing.
      */}
      {articles.length > 0 && (
        <section className="border-t border-line py-20 md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="label-eyebrow">More reading</p>
              <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink md:text-4xl">
                Room-by-room guides.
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
