import type { Metadata } from "next"
import { getArticlePath, getSeriesMeta, type InsightsSeriesSlug } from "../env"
import { urlForOgImage } from "./image"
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
  const canonicalUrl =
    article.seo?.canonicalUrl && article.seo.canonicalUrl.startsWith("https://")
      ? article.seo.canonicalUrl
      : `${siteUrl}${canonicalPath}`

  const rawMetaTitle = article.seo?.metaTitle?.trim()
  const pageTitle = rawMetaTitle
    ? rawMetaTitle.includes("|")
      ? rawMetaTitle
      : `${rawMetaTitle} | ${fallbackTitle}`
    : `${article.title} | ${fallbackTitle}`
  const socialTitle = rawMetaTitle || article.title
  const description = article.seo?.metaDescription || article.excerpt
  const ogImageUrl = urlForOgImage(article.seo?.ogImage || article.coverImage)
  const ogImageAlt =
    article.seo?.ogImage?.alt || article.coverImage?.alt || article.title
  const ogLocale = article.language === "en-CA" ? "en_CA" : "en_US"

  return {
    title: pageTitle,
    description,
    authors: article.author?.name
      ? [{ name: article.author.name }]
      : [{ name: "Nexus Research" }],
    keywords: article.tags,
    alternates: {
      canonical: canonicalUrl,
      types: {
        "application/rss+xml": `${siteUrl}/insights/rss.xml`,
      },
    },
    robots: isDraftMode
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      title: socialTitle,
      description,
      type: "article",
      locale: ogLocale,
      url: canonicalUrl,
      siteName: "Nexus Research",
      section: fallbackTitle,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      authors: article.author?.name ? [article.author.name] : ["Nexus Research"],
      tags: article.tags,
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              width: 1200,
              height: 630,
              type: "image/jpeg",
              alt: ogImageAlt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ogImageUrl ? [{ url: ogImageUrl, alt: ogImageAlt }] : undefined,
    },
  }
}
