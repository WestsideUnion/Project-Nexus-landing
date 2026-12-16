import React from "react"
import Link from "next/link"
import { ArrowRight, Clock, FlaskConical, TrendingUp } from "lucide-react"
import { getArticlePath, getSeriesMeta } from "@/sanity/env"
import { urlForImage } from "@/sanity/lib/image"
import type { InsightsArticleSummary } from "@/sanity/lib/types"
import { EvidenceBasisPill, formatEditorialDate } from "./editorial-primitives"

export { formatEditorialDate }

interface ArticleCardProps {
  article: InsightsArticleSummary
  featured?: boolean
  variant?: "research" | "business" | "compact"
}

export function ArticleCard({
  article,
  featured = false,
  variant,
}: ArticleCardProps) {
  const resolvedVariant =
    variant ?? (article.series === "research-notes" ? "research" : "business")
  const href = getArticlePath(article.series, article.slug)
  const seriesMeta = getSeriesMeta(article.series)
  const coverUrl = urlForImage(article.coverImage, {
    width: featured ? 1400 : 900,
    quality: 86,
  })
  const authorAvatarUrl = urlForImage(article.author?.portrait, {
    width: 96,
    height: 96,
    quality: 85,
  })
  const SeriesIcon =
    article.series === "research-notes" ? FlaskConical : TrendingUp

  // ── Featured Asymmetric Editorial Spotlight (/insights) ────────────────────
  if (featured) {
    return (
      <Link
        href={href}
        className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-black/10 bg-white overflow-hidden hover:border-black/22 transition-colors duration-200 shadow-xs"
      >
        <div className="lg:col-span-7 relative bg-nx-alt aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden border-b lg:border-b-0 lg:border-r border-black/8">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={article.coverImage?.alt || article.title}
              className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-12 bg-nx-alt">
              <SeriesIcon className="w-10 h-10 text-black/20" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-nx-ink text-white font-medium text-[11px]">
                <SeriesIcon className="w-3 h-3" aria-hidden="true" />
                <span>{seriesMeta?.title ?? article.series}</span>
              </span>
              {article.categories?.[0] && (
                <span className="px-2.5 py-0.5 rounded-full bg-nx-alt border border-black/8 text-black/70 text-[11px]">
                  {article.categories[0].title}
                </span>
              )}
              <EvidenceBasisPill basis={article.evidenceBasis} compact />
            </div>

            <h2
              className="text-2xl sm:text-[30px] font-light tracking-[-0.02em] text-nx-ink group-hover:text-nx-accent transition-colors leading-[1.16] text-balance"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              {article.title}
            </h2>

            <p className="text-sm sm:text-[15px] text-nx-ink-2 leading-relaxed line-clamp-3">
              {article.excerpt}
            </p>
          </div>

          <div className="pt-5 border-t border-black/8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {authorAvatarUrl && (
                <img
                  src={authorAvatarUrl}
                  alt={article.author?.portrait?.alt || article.author?.name || ""}
                  className="w-8 h-8 rounded-full object-cover border border-black/10 shrink-0"
                />
              )}
              <div className="min-w-0">
                <div className="text-xs font-medium text-nx-ink truncate">
                  {article.author?.name || "Nexus Research"}
                </div>
                <div className="flex items-center gap-2 text-[11px] text-black/55 tabular-nums">
                  <time dateTime={article.publishedAt}>
                    {formatEditorialDate(article.publishedAt)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {article.readingTimeMinutes} min read
                  </span>
                </div>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent">
              <span>Read</span>
              <ArrowRight
                className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    )
  }

  // ── Compact Homepage Card (Latest Insights on /) ───────────────────────────
  if (resolvedVariant === "compact") {
    return (
      <Link
        href={href}
        className="group flex flex-col rounded-2xl border border-black/8 bg-white overflow-hidden hover:border-black/20 transition-colors duration-200"
      >
        <div className="relative aspect-[16/10] bg-nx-alt overflow-hidden border-b border-black/6">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={article.coverImage?.alt || article.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-nx-alt">
              <SeriesIcon className="w-7 h-7 text-black/20" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-medium text-nx-ink/75">
                <SeriesIcon className="w-3 h-3 text-nx-accent" aria-hidden="true" />
                <span>{seriesMeta?.title ?? article.series}</span>
              </span>
            </div>

            <h3
              className="text-base sm:text-[17px] font-medium tracking-[-0.01em] text-nx-ink group-hover:text-nx-accent transition-colors leading-snug line-clamp-2"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              {article.title}
            </h3>
          </div>

          <div className="pt-3 border-t border-black/6 flex items-center justify-between text-xs text-black/55 tabular-nums">
            <time dateTime={article.publishedAt}>
              {formatEditorialDate(article.publishedAt)}
            </time>
            <ArrowRight
              className="w-3.5 h-3.5 text-black/40 group-hover:text-nx-accent group-hover:translate-x-0.5 transition-all"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    )
  }

  // ── Research Notes Card (Structured Technical Journal Style) ───────────────
  if (resolvedVariant === "research") {
    return (
      <Link
        href={href}
        className="group flex flex-col justify-between rounded-xl border border-black/10 bg-white overflow-hidden hover:border-black/25 transition-colors duration-200"
      >
        <div>
          {coverUrl && (
            <div className="relative aspect-[16/9] bg-nx-alt overflow-hidden border-b border-black/8">
              <img
                src={coverUrl}
                alt={article.coverImage?.alt || article.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {article.categories?.[0] && (
                <span className="px-2 py-0.5 rounded bg-nx-alt border border-black/8 text-[11px] font-medium text-nx-ink/75">
                  {article.categories[0].title}
                </span>
              )}
              <EvidenceBasisPill basis={article.evidenceBasis} compact />
            </div>

            <h3
              className="text-lg font-medium tracking-[-0.015em] text-nx-ink group-hover:text-nx-accent transition-colors leading-[1.28] line-clamp-2"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              {article.title}
            </h3>

            <p className="text-sm text-black/65 leading-relaxed line-clamp-3">
              {article.excerpt}
            </p>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-3.5 border-t border-black/8 bg-nx-alt/40 flex items-center justify-between gap-3 text-xs text-black/60 tabular-nums">
          <span className="truncate font-medium text-nx-ink/80">
            {article.author?.name || "Nexus Research"}
          </span>
          <div className="flex items-center gap-2 shrink-0 font-mono text-[11px]">
            <time dateTime={article.publishedAt}>
              {formatEditorialDate(article.publishedAt)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min</span>
          </div>
        </div>
      </Link>
    )
  }

  // ── Business Insights Card (Premium Editorial Magazine Style) ──────────────
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-2xl border border-black/8 bg-white overflow-hidden hover:border-black/20 transition-colors duration-200"
    >
      <div className="relative aspect-[16/10] bg-nx-alt overflow-hidden border-b border-black/6">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={article.coverImage?.alt || article.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-nx-alt">
            <TrendingUp className="w-8 h-8 text-black/20" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-black/55 tabular-nums">
            {article.categories?.[0] && (
              <>
                <span className="font-medium text-nx-accent">
                  {article.categories[0].title}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <time dateTime={article.publishedAt}>
              {formatEditorialDate(article.publishedAt)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min read</span>
          </div>

          <h3
            className="text-xl font-light tracking-[-0.015em] text-nx-ink group-hover:text-nx-accent transition-colors leading-[1.24] line-clamp-2"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            {article.title}
          </h3>

          <p className="text-sm text-black/65 leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>

        <div className="pt-4 border-t border-black/6 flex items-center justify-between text-xs">
          <span className="font-medium text-nx-ink/80 truncate">
            {article.author?.name || "Nexus Editorial"}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-nx-accent shrink-0">
            <span>Read article</span>
            <ArrowRight
              className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  )
}
