import { INDUSTRIES_DATA } from "@/lib/site-data"
import { getPublishedArticleSlugs } from "@/sanity/lib/fetch"
import { getArticlePath } from "@/sanity/env"

export const dynamic = "force-dynamic"

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

export async function GET() {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.nexus-research.tech"
  ).replace(/\/$/, "")
  const nowIso = new Date().toISOString()

  const staticRoutes = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/pricing", changeFrequency: "weekly", priority: 0.9 },
    { path: "/industries", changeFrequency: "weekly", priority: 0.9 },
    { path: "/insights", changeFrequency: "weekly", priority: 0.9 },
    { path: "/insights/research-notes", changeFrequency: "weekly", priority: 0.85 },
    { path: "/insights/business-insights", changeFrequency: "weekly", priority: 0.85 },
    { path: "/solutions/nexus-intelligence", changeFrequency: "weekly", priority: 0.9 },
    { path: "/how-it-works", changeFrequency: "monthly", priority: 0.8 },
    { path: "/team-access", changeFrequency: "monthly", priority: 0.8 },
    { path: "/nexus-edge", changeFrequency: "monthly", priority: 0.8 },
    { path: "/nexus-sense", changeFrequency: "monthly", priority: 0.7 },
    { path: "/nexus-bot", changeFrequency: "monthly", priority: 0.7 },
    { path: "/start-business-canada", changeFrequency: "monthly", priority: 0.8 },
    { path: "/connections", changeFrequency: "monthly", priority: 0.7 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ]

  const industryRoutes = INDUSTRIES_DATA.map((ind) => ({
    path: `/industries/${ind.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  // Strictly published & live Sanity articles only (future-scheduled & drafts excluded)
  const publishedArticles = await getPublishedArticleSlugs()

  const urls = [
    ...[...staticRoutes, ...industryRoutes].map((r) => ({
      loc: `${baseUrl}${r.path}`,
      lastmod: nowIso,
      changefreq: r.changeFrequency,
      priority: r.priority,
    })),
    ...publishedArticles.map((article) => ({
      loc: `${baseUrl}${getArticlePath(article.series, article.slug)}`,
      lastmod: article.updatedAt
        ? new Date(article.updatedAt).toISOString()
        : article.publishedAt
          ? new Date(article.publishedAt).toISOString()
          : nowIso,
      changefreq: "monthly",
      priority: 0.8,
    })),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `<url>
<loc>${escapeXml(u.loc)}</loc>
<lastmod>${u.lastmod}</lastmod>
<changefreq>${u.changefreq}</changefreq>
<priority>${u.priority}</priority>
</url>`
  )
  .join("\n")}
</urlset>
`

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  })
}
