import type { Metadata } from "next";
import { ArticleIndex } from "@/components/articles/ArticleIndex";
import { PageHeader } from "@/components/layout/PageHeader";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { getArticles, getTags } from "@/lib/articles";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Design ideas",
  description: `Room-by-room interior design ideas from ${siteConfig.name} — kitchens, wardrobes, living rooms and more, drawn from homes we have actually built.`,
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
        title="Ideas that came out of real homes."
        intro="Room-by-room thinking from projects we have finished — what worked, what we would do differently, and the measurements behind both."
      />

      <section className="container-page pb-24 md:pb-32">
        <ArticleIndex articles={articles} tags={tags} />
      </section>

      <ConsultationCta />
    </>
  );
}
