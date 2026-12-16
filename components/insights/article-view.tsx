import React from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  FlaskConical,
  RefreshCw,
  TrendingUp,
} from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackToTop } from "@/components/shared-ui"
import { getArticlePath, getSeriesMeta } from "@/sanity/env"
import { urlForImage } from "@/sanity/lib/image"
import type { InsightsArticleDetail } from "@/sanity/lib/types"
import { ArticleCard, formatEditorialDate } from "./article-card"
import { DraftModeBanner } from "./draft-mode-banner"
import { PortableTextRenderer } from "./portable-text-renderer"

const PLATFORM_LABELS: Record<string, string> = {
  website: "Website",
  linkedin: "LinkedIn",
  x: "X",
  github: "GitHub",
  scholar: "Google Scholar",
  orcid: "ORCID",
}

const REFERENCE_STATUS_LABELS: Record<string, string> = {
  "peer-reviewed": "Peer-Reviewed",
  preprint: "Preprint",
  "industry-report": "Industry Report",
  "technical-standard": "Technical Standard",
  regulatory: "Regulatory",
  "working-paper": "Working Paper",
  whitepaper: "Whitepaper",
  "technical-doc": "Technical Doc",
  press: "Press",
}

function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

export function ArticleView({
  article,
  isDraftMode = false,
}: {
  article: InsightsArticleDetail
  isDraftMode?: boolean
}) {
  const seriesMeta = getSeriesMeta(article.series)
  const SeriesIcon = article.series === "research-notes" ? FlaskConical : TrendingUp
  const coverUrl = urlForImage(article.coverImage, { width: 1600, quality: 90 })
  const authorPortraitUrl = urlForImage(article.author?.portrait, {
    width: 192,
    height: 192,
    quality: 88,
  })
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.nexus-research.tech"
  const canonicalUrl = `${siteUrl}${getArticlePath(article.series, article.slug)}`

  const jsonLd = !isDraftMode
    ? {
        "@context": "https://schema.org",
        "@type":
          article.series === "research-notes" ? "ScholarlyArticle" : "Article",
        headline: article.seo?.metaTitle || article.title,
        description: article.seo?.metaDescription || article.excerpt,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt || article.publishedAt,
        mainEntityOfPage: canonicalUrl,
        image: coverUrl ? [coverUrl] : undefined,
        author: article.author
          ? {
              "@type": "Person",
              name: article.author.name,
              jobTitle: article.author.role,
            }
          : {
              "@type": "Organization",
              name: "Nexus Research",
            },
        publisher: {
          "@type": "Organization",
          name: "Nexus Research — Westside Union",
          url: siteUrl,
        },
      }
    : null

  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      <MobileNav />
      {isDraftMode && <DraftModeBanner />}

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
        />
      )}

      <article>
        {/* ── ARTICLE HEADER ───────────────────────────────────────────────── */}
        <header className="pt-36 pb-12 px-6 md:px-12 lg:px-20 border-b border-black/6 bg-white">
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-mono text-black/50"
            >
              <Link
                href="/insights"
                className="hover:text-nx-ink transition-colors inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Insights</span>
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={seriesMeta?.href ?? "/insights"}
                className="hover:text-nx-ink transition-colors"
              >
                {seriesMeta?.title ?? article.series}
              </Link>
            </nav>

            {/* Series + Category Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={seriesMeta?.href ?? "/insights"}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-nx-ink text-white hover:bg-black/85 transition-colors"
              >
                <SeriesIcon className="w-3 h-3" aria-hidden="true" />
                <span>{seriesMeta?.title ?? article.series}</span>
              </Link>
              {article.categories?.map((cat) => (
                <Link
                  key={cat._id}
                  href={`${seriesMeta?.href ?? "/insights"}?category=${encodeURIComponent(cat.slug)}`}
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-nx-accent-soft text-nx-accent hover:bg-nx-accent/15 transition-colors"
                >
                  {cat.title}
                </Link>
              ))}
            </div>

            {/* Title & Standfirst */}
            <h1
              className="text-3xl sm:text-4xl md:text-[44px] font-light tracking-tight text-nx-ink leading-[1.12] text-balance"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-black/65 font-light leading-relaxed">
              {article.excerpt}
            </p>

            {/* Byline & Dates */}
            <div className="pt-5 border-t border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {article.author && (
                <div className="flex items-center gap-3">
                  {authorPortraitUrl && (
                    <img
                      src={authorPortraitUrl}
                      alt={article.author.portrait?.alt || article.author.name}
                      className="w-10 h-10 rounded-full object-cover border border-black/10 shrink-0"
                    />
                  )}
                  <div>
                    <div className="text-sm font-medium text-nx-ink">
                      {article.author.name}
                    </div>
                    <div className="text-xs text-black/55">{article.author.role}</div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-black/55">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <time dateTime={article.publishedAt}>
                    {formatEditorialDate(article.publishedAt)}
                  </time>
                </span>
                {article.updatedAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Updated {formatEditorialDate(article.updatedAt)}</span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{article.readingTimeMinutes} min read</span>
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* ── COVER IMAGE ──────────────────────────────────────────────────── */}
        {coverUrl && (
          <div className="bg-white border-b border-black/6 px-6 md:px-12 lg:px-20 py-8">
            <figure className="max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-3xl border border-black/8 bg-nx-alt">
                <img
                  src={coverUrl}
                  alt={article.coverImage?.alt || article.title}
                  className="w-full h-auto max-h-[540px] object-cover"
                />
              </div>
              {(article.coverImage?.caption || article.coverImage?.credit) && (
                <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs text-black/55">
                  {article.coverImage?.caption && (
                    <span>{article.coverImage.caption}</span>
                  )}
                  {article.coverImage?.credit && (
                    <span className="font-mono text-[11px] text-black/45">
                      {article.coverImage.credit}
                    </span>
                  )}
                </figcaption>
              )}
            </figure>
          </div>
        )}

        {/* ── ARTICLE BODY ─────────────────────────────────────────────────── */}
        <div className="bg-white px-6 md:px-12 lg:px-20 py-14 border-b border-black/6">
          <div className="max-w-3xl mx-auto">
            <PortableTextRenderer value={article.body} />

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-12 pt-6 border-t border-black/8 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-black/45 mr-1">
                  Tags:
                </span>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-nx-alt border border-black/6 text-black/65"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* References & External Sources */}
            {article.references && article.references.length > 0 && (
              <section
                aria-labelledby="references-heading"
                className="mt-12 rounded-2xl border border-black/8 bg-nx-alt/65 p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-center justify-between gap-2 border-b border-black/8 pb-3">
                  <h2
                    id="references-heading"
                    className="text-xs font-mono uppercase tracking-widest text-nx-ink font-semibold"
                  >
                    References &amp; External Sources
                  </h2>
                  <span className="text-[11px] font-mono text-black/45">
                    {article.references.length}{" "}
                    {article.references.length === 1 ? "source" : "sources"}
                  </span>
                </div>

                <ol className="space-y-4">
                  {article.references.map((ref, idx) => {
                    const doiHref = ref.doi
                      ? `https://doi.org/${encodeURIComponent(ref.doi.trim())}`
                      : null
                    const statusLabel = ref.publicationStatus
                      ? REFERENCE_STATUS_LABELS[ref.publicationStatus] ||
                        ref.publicationStatus
                      : null

                    return (
                      <li
                        key={ref._id}
                        className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed"
                      >
                        <span className="font-mono text-[11px] text-black/45 pt-0.5 shrink-0 w-6">
                          [{idx + 1}]
                        </span>
                        <div className="space-y-1 min-w-0">
                          <div className="text-nx-ink font-medium">
                            {ref.title}
                            {statusLabel && (
                              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white border border-black/10 text-black/60 align-middle">
                                {statusLabel}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-black/65">
                            {[ref.authorsOrOrganization, ref.publishedDate, ref.citationDetails]
                              .filter(Boolean)
                              .join(" · ")}
                          </div>
                          {ref.notes && (
                            <p className="text-xs text-black/55 italic">{ref.notes}</p>
                          )}
                          {(ref.url || doiHref) && (
                            <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs">
                              {ref.url && (
                                <a
                                  href={ref.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-nx-accent hover:underline underline-offset-4"
                                >
                                  <span>Primary Source</span>
                                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                </a>
                              )}
                              {doiHref && (
                                <a
                                  href={doiHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-mono text-[11px] text-nx-accent hover:underline underline-offset-4"
                                >
                                  <span>DOI: {ref.doi}</span>
                                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </section>
            )}

            {/* Author Biography Card */}
            {article.author && (
              <section
                aria-label="About the Author"
                className="mt-10 rounded-2xl border border-black/8 bg-white p-6 flex flex-col sm:flex-row items-start gap-5"
              >
                {authorPortraitUrl && (
                  <img
                    src={authorPortraitUrl}
                    alt={article.author.portrait?.alt || article.author.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-black/10 shrink-0"
                  />
                )}
                <div className="space-y-2 min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-black/45">
                    Written by
                  </div>
                  <div>
                    <div className="text-base font-medium text-nx-ink">
                      {article.author.name}
                    </div>
                    <div className="text-xs text-black/60">{article.author.role}</div>
                  </div>
                  {article.author.bio && (
                    <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                      {article.author.bio}
                    </p>
                  )}
                  {article.author.links && article.author.links.length > 0 && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {article.author.links.map((link, idx) => (
                        <a
                          key={link._key || idx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-nx-accent hover:underline underline-offset-4"
                        >
                          <span>
                            {link.label || PLATFORM_LABELS[link.platform] || link.platform}
                          </span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>
        </div>
      </article>

      {/* ── RELATED ARTICLES ───────────────────────────────────────────────── */}
      {article.relatedArticles && article.relatedArticles.length > 0 && (
        <section className="py-16 px-6 md:px-12 lg:px-20 border-b border-black/6">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xs font-mono uppercase tracking-widest text-black/55">
                Related Reading
              </h2>
              <Link
                href={seriesMeta?.href ?? "/insights"}
                className="inline-flex items-center gap-1 text-xs font-medium text-nx-accent hover:underline underline-offset-4"
              >
                <span>More from {seriesMeta?.title ?? "Insights"}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {article.relatedArticles.map((rel) => (
                <ArticleCard key={rel._id} article={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── EDITORIAL CTA ──────────────────────────────────────────────────── */}
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-4xl mx-auto rounded-3xl border border-black/8 bg-nx-alt p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="text-[11px] font-mono uppercase tracking-widest text-black/50">
              Nexus Research · Westside Union
            </div>
            <h2
              className="text-2xl font-light tracking-tight text-nx-ink"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              See how Nexus applies this research to real business operations.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium uppercase tracking-wider hover:bg-nx-accent-hover transition-colors"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-black/12 text-nx-ink text-xs font-medium uppercase tracking-wider hover:border-black/30 transition-colors"
            >
              <span>All Insights</span>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
