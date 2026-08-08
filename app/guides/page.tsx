import type { Metadata } from "next";
import { ArticleIndex } from "@/components/articles/ArticleIndex";
import { PageHeader } from "@/components/layout/PageHeader";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { getArticles, getTags } from "@/lib/articles";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Guides",
  description: `Straight answers on interior design cost, timelines and materials from ${siteConfig.name}.`,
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
        intro="Cost, timelines, materials and process — explained the way we would explain them to you across a table, without the sales pitch."
      />

      <section className="container-page pb-24 md:pb-32">
        <ArticleIndex articles={articles} tags={tags} />
      </section>

      <ConsultationCta />
    </>
  );
}
