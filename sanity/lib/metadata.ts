import type { Metadata } from "next"
import { getArticlePath, getSeriesMeta, type InsightsSeriesSlug } from "../env"
import { urlForImage } from "./image"
import type { InsightsArticleDetail } from "./types"

export function buildArticleMetadata(
  article: InsightsArticleDetail | null,
  series: InsightsSeriesSlug,
  isDraftMode: boolean
): Metadata {
  const seriesMeta = getSeriesMeta(series)
  const fallbackTitle = seriesMeta?.title ?? "Nexus Insights"

  if (!article) {
    return {
      title: `Article Not Found | ${fallbackTitle}`,
      robots: { index: false, follow: false },
    }
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.nexus-research.tech"
  const canonicalPath = getArticlePath(article.series, article.slug)
  const title = article.seo?.metaTitle || article.title
  const description = article.seo?.metaDescription || article.excerpt
  const ogImageUrl = urlForImage(article.seo?.ogImage || article.coverImage, {
    width: 1200,
    height: 630,
    quality: 85,
  })
  const ogImageAlt =
    article.seo?.ogImage?.alt || article.coverImage?.alt || article.title

  return {
    title: `${title} | ${fallbackTitle}`,
    description,
    alternates: {
      canonical: `${siteUrl}${canonicalPath}`,
    },
    robots: isDraftMode ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      type: "article",
      url: `${siteUrl}${canonicalPath}`,
      siteName: "Nexus Insights",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      authors: article.author?.name ? [article.author.name] : ["Nexus Research"],
      tags: article.tags,
      images: ogImageUrl
        ? [{ url: ogImageUrl, width: 1200, height: 630, alt: ogImageAlt }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImageUrl ? [ogImageUrl] : undefined,
    },
  }
}
