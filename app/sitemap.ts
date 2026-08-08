import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { getCityLandings } from "@/lib/city-landing";
import { featuredProjects } from "@/lib/content";
import { publishedLocations, siteConfig } from "@/lib/site-config";

/**
 * Fully data-driven.
 *
 * Every list here comes from the same source the pages themselves read, so a
 * route cannot end up in the sitemap without existing — or exist without being
 * listed. Two exclusions are deliberate:
 *
 *  - Unpublished locations. `publishedLocations` filters them, so a studio
 *    with an unconfirmed address is never advertised to a crawler.
 *  - Draft articles. `getAllArticles` filters them in production builds.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/projects", priority: 0.9 },
    { path: "/consultation", priority: 0.9 },
    { path: "/quote", priority: 0.9 },
    { path: "/services", priority: 0.8 },
    { path: "/design-ideas", priority: 0.8 },
    { path: "/guides", priority: 0.8 },
    { path: "/experience-centre", priority: 0.7 },
    { path: "/studio", priority: 0.7 },
    { path: "/contact", priority: 0.6 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
    { path: "/disclaimer", priority: 0.2 },
  ];

  const articles = await getAllArticles();

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route.path}`,
      lastModified: now,
      priority: route.priority,
    })),

    // High priority: these answer the highest-intent query this business has.
    ...getCityLandings().map((city) => ({
      url: `${base}/${city.slug}`,
      lastModified: now,
      priority: 0.9,
    })),

    ...publishedLocations.map((location) => ({
      url: `${base}/experience-centre/${location.slug}`,
      lastModified: now,
      priority: 0.7,
    })),

    ...featuredProjects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: now,
      priority: 0.6,
    })),

    ...articles.map((article) => ({
      url: `${base}${article.href}`,
      lastModified: new Date(article.date),
      priority: 0.5,
    })),
  ];
  // /thank-you is deliberately excluded — it is noindex.
}
