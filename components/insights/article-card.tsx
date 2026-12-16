import React from "react"
import Link from "next/link"
import { ArrowRight, Clock, FlaskConical, TrendingUp } from "lucide-react"
import { getArticlePath, getSeriesMeta } from "@/sanity/env"
import { urlForImage } from "@/sanity/lib/image"
import type { InsightsArticleSummary } from "@/sanity/lib/types"

export function formatEditorialDate(isoDate?: string): string {
  if (!isoDate) return ""
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) return ""
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export function ArticleCard({
  article,
  featured = false,
}: {
  article: InsightsArticleSummary
  featured?: boolean
}) {
  const href = getArticlePath(article.series, article.slug)
  const seriesMeta = getSeriesMeta(article.series)
  const coverUrl = urlForImage(article.coverImage, {
    width: featured ? 1200 : 800,
    quality: 85,
  })
  const authorAvatarUrl = urlForImage(article.author?.portrait, {
    width: 96,
    height: 96,
    quality: 85,
  })
  const SeriesIcon = article.series === "research-notes" ? FlaskConical : TrendingUp

  if (featured) {
    return (
      <Link
        href={href}
        className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl border border-black/8 bg-white overflow-hidden hover:border-black/18 transition-all duration-300 shadow-2xs hover:shadow-md"
      >
        <div className="lg:col-span-6 relative bg-nx-alt min-h-[240px] sm:min-h-[300px] overflow-hidden">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={article.coverImage?.alt || article.title}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-10 bg-gradient-to-br from-nx-alt via-white to-nx-accent-soft/50">
              <SeriesIcon className="w-12 h-12 text-black/20" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-nx-ink text-white">
                Featured
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-black/5 text-black/70">
                <SeriesIcon className="w-3 h-3" aria-hidden="true" />
                {seriesMeta?.title ?? article.series}
              </span>
            </div>

            <h2
              className="text-2xl sm:text-3xl font-light tracking-tight text-nx-ink group-hover:text-nx-accent transition-colors leading-[1.18]"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              {article.title}
            </h2>

            <p className="text-sm sm:text-[15px] text-black/65 leading-relaxed line-clamp-3">
              {article.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-black/6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {authorAvatarUrl && (
                <img
                  src={authorAvatarUrl}
                  alt={article.author?.portrait?.alt || article.author?.name || ""}
                  className="w-8 h-8 rounded-full object-cover border border-black/10 shrink-0"
                />
              )}
              <div className="min-w-0">
                {article.author?.name && (
                  <div className="text-xs font-medium text-nx-ink truncate">
                    {article.author.name}
                  </div>
                )}
                <div className="flex items-center gap-2 text-[11px] text-black/55 font-mono">
                  <span>{formatEditorialDate(article.publishedAt)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {article.readingTimeMinutes} min read
                  </span>
                </div>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent">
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

  return (
    <Link
      href={href}
      className="group flex flex-col rounded-2xl border border-black/8 bg-white overflow-hidden hover:border-black/18 transition-all duration-300 shadow-2xs hover:shadow-sm"
    >
      <div className="relative aspect-[16/10] bg-nx-alt overflow-hidden border-b border-black/6">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={article.coverImage?.alt || article.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-nx-alt via-white to-black/[0.03]">
            <SeriesIcon className="w-8 h-8 text-black/20" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-black/5 text-black/65">
              <SeriesIcon className="w-3 h-3" aria-hidden="true" />
              {seriesMeta?.shortTitle ?? article.series}
            </span>
            {article.categories?.[0] && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-nx-accent-soft text-nx-accent">
                {article.categories[0].title}
              </span>
            )}
          </div>

          <h3
            className="text-lg sm:text-xl font-normal tracking-tight text-nx-ink group-hover:text-nx-accent transition-colors leading-snug line-clamp-2"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            {article.title}
          </h3>

          <p className="text-xs sm:text-sm text-black/65 leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>

        <div className="pt-3.5 border-t border-black/6 flex items-center justify-between gap-3 text-[11px] text-black/55">
          <div className="truncate font-medium text-nx-ink/80">
            {article.author?.name || "Nexus Research"}
          </div>
          <div className="flex items-center gap-2 font-mono shrink-0">
            <span>{formatEditorialDate(article.publishedAt)}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
