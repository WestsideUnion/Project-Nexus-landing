import "server-only"

import { draftMode } from "next/headers"
import type { InsightsSeriesSlug } from "../env"
import { publicClient } from "./client"
import { getPreviewClient } from "./server-client"
import { calculateReadingTime } from "./reading-time"
import {
  PREVIEW_ARTICLE_BY_SLUG_QUERY,
  PREVIEW_ARTICLES_QUERY,
  PUBLISHED_ARTICLE_BY_SLUG_QUERY,
  PUBLISHED_ARTICLE_SLUGS_QUERY,
  PUBLISHED_ARTICLES_QUERY,
  PUBLISHED_CATEGORIES_QUERY,
} from "./queries"
import type {
  EditorialPortableTextNode,
  InsightsArticleDetail,
  InsightsArticleSummary,
  InsightsCategory,
  PublishedArticleSlugRecord,
} from "./types"

// Short revalidation window ensures scheduled articles go live automatically
// within ~60 seconds of their America/Toronto publication time.
const DEFAULT_REVALIDATE_SECONDS = 60

function isLiveNow(publishedAt?: string | null, nowMs = Date.now()): boolean {
  if (!publishedAt) return false
  const ms = new Date(publishedAt).getTime()
  return Number.isFinite(ms) && ms <= nowMs
}

interface RawArticleSummary extends Omit<InsightsArticleSummary, "readingTimeMinutes"> {
  readingTimeOverride?: number | null
  bodyWordSource?: EditorialPortableTextNode[] | null
}

interface RawArticleDetail extends Omit<InsightsArticleDetail, "readingTimeMinutes" | "relatedArticles"> {
  readingTimeOverride?: number | null
  relatedArticles?: RawArticleSummary[] | null
}

function hydrateSummary(raw: RawArticleSummary): InsightsArticleSummary {
  const { readingTimeOverride, bodyWordSource, ...rest } = raw
  return {
    ...rest,
    categories: Array.isArray(rest.categories) ? rest.categories.filter(Boolean) : [],
    tags: Array.isArray(rest.tags) ? rest.tags.filter(Boolean) : [],
    readingTimeMinutes: calculateReadingTime(bodyWordSource, readingTimeOverride),
  }
}

async function resolveDraftMode(explicitPreview?: boolean): Promise<boolean> {
  if (typeof explicitPreview === "boolean") {
    return explicitPreview
  }
  try {
    const dm = await draftMode()
    return dm.isEnabled
  } catch {
    // Outside of a request context (e.g., generateStaticParams / sitemap)
    return false
  }
}

export async function getArticles(options?: {
  series?: InsightsSeriesSlug
  category?: string
  preview?: boolean
  limit?: number
  orderByDateOnly?: boolean
}): Promise<InsightsArticleSummary[]> {
  const isPreview = await resolveDraftMode(options?.preview)
  const client = isPreview ? getPreviewClient() : publicClient
  if (!client) return []

  const series = options?.series ?? ""
  const category = options?.category ?? ""
  const query = isPreview ? PREVIEW_ARTICLES_QUERY : PUBLISHED_ARTICLES_QUERY
  const tags = ["insights", "article", "author", "category"]
  if (series) tags.push(`series:${series}`)

  try {
    const rows = await client.fetch<RawArticleSummary[]>(
      query,
      { series, category },
      isPreview
        ? { cache: "no-store" }
        : { next: { revalidate: DEFAULT_REVALIDATE_SECONDS, tags } }
    )
    const nowMs = Date.now()
    let hydrated = Array.isArray(rows) ? rows.map(hydrateSummary) : []
    if (!isPreview) {
      hydrated = hydrated.filter((a) => isLiveNow(a.publishedAt, nowMs))
    }
    if (options?.orderByDateOnly) {
      hydrated = [...hydrated].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
    }
    if (typeof options?.limit === "number" && options.limit > 0) {
      return hydrated.slice(0, options.limit)
    }
    return hydrated
  } catch (error) {
    console.error("[Nexus Insights] Failed to fetch articles from Sanity:", error)
    return []
  }
}

export async function getArticleBySlug(options: {
  series: InsightsSeriesSlug
  slug: string
  preview?: boolean
}): Promise<InsightsArticleDetail | null> {
  const isPreview = await resolveDraftMode(options.preview)
  const client = isPreview ? getPreviewClient() : publicClient
  if (!client) return null

  const query = isPreview ? PREVIEW_ARTICLE_BY_SLUG_QUERY : PUBLISHED_ARTICLE_BY_SLUG_QUERY
  const tags = [
    "insights",
    "article",
    `series:${options.series}`,
    `article:${options.series}:${options.slug}`,
    "author",
    "category",
    "researchReference",
  ]

  try {
    const raw = await client.fetch<RawArticleDetail | null>(
      query,
      { series: options.series, slug: options.slug },
      isPreview
        ? { cache: "no-store" }
        : { next: { revalidate: DEFAULT_REVALIDATE_SECONDS, tags } }
    )

    if (!raw) return null
    const nowMs = Date.now()
    if (!isPreview && !isLiveNow(raw.publishedAt, nowMs)) {
      return null
    }

    const { readingTimeOverride, relatedArticles, ...rest } = raw
    return {
      ...rest,
      body: Array.isArray(rest.body) ? rest.body : [],
      categories: Array.isArray(rest.categories) ? rest.categories.filter(Boolean) : [],
      tags: Array.isArray(rest.tags) ? rest.tags.filter(Boolean) : [],
      references: Array.isArray(rest.references) ? rest.references.filter(Boolean) : [],
      relatedArticles: Array.isArray(relatedArticles)
        ? relatedArticles
            .filter(Boolean)
            .map(hydrateSummary)
            .filter((rel) => isPreview || isLiveNow(rel.publishedAt, nowMs))
        : [],
      readingTimeMinutes: calculateReadingTime(rest.body, readingTimeOverride),
    }
  } catch (error) {
    console.error(
      `[Nexus Insights] Failed to fetch article ${options.series}/${options.slug}:`,
      error
    )
    return null
  }
}

/**
 * Strictly returns published article slugs for static route generation and sitemap.
 * Never uses the preview client or read token, guaranteeing unpublished drafts
 * can never appear in sitemaps or pre-rendered public routes.
 */
export async function getPublishedArticleSlugs(
  series?: InsightsSeriesSlug
): Promise<PublishedArticleSlugRecord[]> {
  if (!publicClient) return []

  try {
    const rows = await publicClient.fetch<PublishedArticleSlugRecord[]>(
      PUBLISHED_ARTICLE_SLUGS_QUERY,
      {},
      { next: { revalidate: DEFAULT_REVALIDATE_SECONDS, tags: ["insights", "article"] } }
    )
    if (!Array.isArray(rows)) return []
    const nowMs = Date.now()
    const live = rows.filter((r) => isLiveNow(r.publishedAt, nowMs))
    return series ? live.filter((r) => r.series === series) : live
  } catch (error) {
    console.error("[Nexus Insights] Failed to fetch published article slugs:", error)
    return []
  }
}

export async function getCategories(options?: {
  series?: InsightsSeriesSlug
}): Promise<InsightsCategory[]> {
  if (!publicClient) return []

  try {
    const rows = await publicClient.fetch<InsightsCategory[]>(
      PUBLISHED_CATEGORIES_QUERY,
      { series: options?.series ?? "" },
      { next: { revalidate: DEFAULT_REVALIDATE_SECONDS, tags: ["insights", "category"] } }
    )
    return Array.isArray(rows) ? rows : []
  } catch (error) {
    console.error("[Nexus Insights] Failed to fetch categories:", error)
    return []
  }
}
