import { MetadataRoute } from "next"
import { INDUSTRIES_DATA } from "@/lib/site-data"
import { getPublishedArticleSlugs } from "@/sanity/lib/fetch"
import { getArticlePath } from "@/sanity/env"

export const dynamic = "force-dynamic"
export const revalidate = 0

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.nexus-research.tech"
  ).replace(/\/$/, "")
  const lastModified = new Date()

  const staticRoutes = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/pricing", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/industries", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/insights", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/insights/research-notes", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/insights/business-insights", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/solutions/nexus-intelligence", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/how-it-works", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/team-access", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/nexus-edge", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/nexus-sense", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/nexus-bot", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/start-business-canada", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/connections", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/faq", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
  ]

  const industryRoutes = INDUSTRIES_DATA.map((ind) => ({
    path: `/industries/${ind.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  // Strictly published Sanity articles only — unpublished drafts are never included
  const publishedArticles = await getPublishedArticleSlugs()
  const articleEntries: MetadataRoute.Sitemap = publishedArticles.map((article) => ({
    url: `${baseUrl}${getArticlePath(article.series, article.slug)}`,
    lastModified: article.updatedAt
      ? new Date(article.updatedAt)
      : article.publishedAt
        ? new Date(article.publishedAt)
        : lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  const staticEntries: MetadataRoute.Sitemap = [...staticRoutes, ...industryRoutes].map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))

  return [...staticEntries, ...articleEntries]
}
