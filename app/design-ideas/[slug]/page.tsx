import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/articles/ArticleLayout";
import { articleSlugs, getArticle, getArticles } from "@/lib/articles";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articleSlugs("design-ideas").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle("design-ideas", slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    // Drafts must never be indexed, even if someone reaches the URL directly.
    ...(article.draft && { robots: { index: false, follow: false } }),
  };
}

export default async function DesignIdeaPage({ params }: Params) {
  const { slug } = await params;
  const article = await getArticle("design-ideas", slug);
  if (!article) notFound();

  const { Body, ...meta } = article;

  const related = (await getArticles("design-ideas"))
    .filter((a) => a.slug !== slug)
    .slice(0, 3);

  return <ArticleLayout article={meta} Body={Body} related={related} />;
}
