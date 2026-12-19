import { NextRequest } from "next/server"
import { getArticlePath, getSeriesMeta, type InsightsSeriesSlug } from "@/sanity/env"
import { getArticles } from "@/sanity/lib/fetch"
import { urlForOgImage } from "@/sanity/lib/image"

export const revalidate = 60

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

function toRfc822Date(isoDate?: string): string {
  const parsed = isoDate ? new Date(isoDate) : new Date()
  if (Number.isNaN(parsed.getTime())) return new Date().toUTCString()
  return parsed.toUTCString()
}

export async function GET(request: NextRequest) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.nexus-research.tech"

  const seriesParam = request.nextUrl.searchParams.get("series")?.trim()
  const series: InsightsSeriesSlug | undefined =
    seriesParam === "research-notes" || seriesParam === "business-insights"
      ? seriesParam
      : undefined

  // Strictly published articles only — drafts are never exposed in RSS feeds
  const articles = await getArticles({
    series,
    preview: false,
    orderByDateOnly: true,
    limit: 50,
  })

  const seriesMeta = series ? getSeriesMeta(series) : null
  const feedTitle = seriesMeta
    ? `${seriesMeta.title} — Nexus Insights`
    : "Nexus Insights — Nexus Research"
  const feedDescription = seriesMeta
    ? seriesMeta.description
    : "Official editorial publication of Nexus Research: technical Research Notes and practical Business Insights."
  const feedLink = seriesMeta ? `${siteUrl}${seriesMeta.href}` : `${siteUrl}/insights`
  const selfLink = series
    ? `${siteUrl}/insights/rss.xml?series=${series}`
    : `${siteUrl}/insights/rss.xml`
  const lastBuildDate = toRfc822Date(articles[0]?.updatedAt || articles[0]?.publishedAt)

  const itemsXml = articles
    .map((article) => {
      const articleUrl = `${siteUrl}${getArticlePath(article.series, article.slug)}`
      const pubDate = toRfc822Date(article.publishedAt)
      const authorName = article.author?.name || "Nexus Research"
      const seriesLabel = getSeriesMeta(article.series)?.title || article.series
      const ogImageUrl = urlForOgImage(article.coverImage)

      const categoryTags = [
        `<category>${escapeXml(seriesLabel)}</category>`,
        ...(article.categories?.map(
          (cat) => `<category>${escapeXml(cat.title)}</category>`
        ) ?? []),
      ].join("\n        ")

      const enclosureXml = ogImageUrl
        ? `\n        <enclosure url="${escapeXml(ogImageUrl)}" type="image/jpeg" length="0" />`
        : ""

      return `      <item>
        <title>${escapeXml(article.title)}</title>
        <link>${escapeXml(articleUrl)}</link>
        <guid isPermaLink="true">${escapeXml(articleUrl)}</guid>
        <pubDate>${pubDate}</pubDate>
        <dc:creator>${escapeXml(authorName)}</dc:creator>
        <description>${escapeXml(article.excerpt)}</description>
        ${categoryTags}${enclosureXml}
      </item>`
    })
    .join("\n")

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(feedTitle)}</title>
    <link>${escapeXml(feedLink)}</link>
    <description>${escapeXml(feedDescription)}</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(selfLink)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`

  return new Response(rssXml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  })
}
