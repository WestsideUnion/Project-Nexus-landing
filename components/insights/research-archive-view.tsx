import React from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, FlaskConical } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackToTop } from "@/components/shared-ui"
import type { InsightsArticleSummary, InsightsCategory } from "@/sanity/lib/types"
import { ArticleCard } from "./article-card"
import { DraftModeBanner } from "./draft-mode-banner"
import { EvidenceBasisPill, formatEditorialDate } from "./editorial-primitives"
import { getArticlePath } from "@/sanity/env"

interface ResearchArchiveViewProps {
  articles: InsightsArticleSummary[]
  categories: InsightsCategory[]
  activeCategorySlug?: string
  isDraftMode?: boolean
}

export function ResearchArchiveView({
  articles,
  categories,
  activeCategorySlug,
  isDraftMode = false,
}: ResearchArchiveViewProps) {
  const featured =
    !activeCategorySlug ? articles.find((a) => a.featured) ?? null : null
  const remaining = featured
    ? articles.filter((a) => a._id !== featured._id)
    : articles

  return (
    <div className="bg-white text-nx-ink min-h-screen font-sans antialiased selection:bg-nx-accent/15 selection:text-nx-ink">
      <MobileNav />
      {isDraftMode && <DraftModeBanner />}

      {/* ── TECHNICAL JOURNAL MASTHEAD ─────────────────────────────────────── */}
      <header className="pt-36 pb-12 px-6 md:px-12 lg:px-20 border-b border-black/10 bg-white">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-black/60 hover:text-nx-ink transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Nexus Insights</span>
            </Link>
            <Link
              href="/insights/business-insights"
              className="inline-flex items-center gap-1.5 text-nx-accent hover:underline underline-offset-4"
            >
              <span>Switch to Business Insights</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3.5">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-nx-ink/75">
                <FlaskConical className="w-4 h-4" aria-hidden="true" />
                <span>Technical Research Journal</span>
              </div>
              <h1
                className="text-4xl sm:text-5xl font-medium tracking-[-0.025em] text-nx-ink leading-[1.08]"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                Nexus Research Notes
              </h1>
              <p className="text-base text-nx-ink-2 leading-relaxed max-w-[62ch]">
                Systems architecture notes, model routing evaluations, benchmark methodology,
                and cited technical findings—explicitly separating lab testing, simulation,
                and field deployment.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right text-xs text-black/55 tabular-nums font-mono">
              {articles.length} published {articles.length === 1 ? "note" : "notes"}
            </div>
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-black/8">
              <span className="text-xs text-black/50 mr-1">Research area:</span>
              <Link
                href="/insights/research-notes"
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs inline-flex items-center border transition-colors ${
                  !activeCategorySlug
                    ? "bg-nx-ink text-white border-nx-ink font-medium"
                    : "bg-white text-black/70 border-black/10 hover:border-black/25 hover:text-nx-ink"
                }`}
              >
                All areas
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  href={`/insights/research-notes?category=${encodeURIComponent(cat.slug)}`}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs inline-flex items-center border transition-colors ${
                    activeCategorySlug === cat.slug
                      ? "bg-nx-ink text-white border-nx-ink font-medium"
                      : "bg-white text-black/70 border-black/10 hover:border-black/25 hover:text-nx-ink"
                  }`}
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* ── ARCHIVE BODY ───────────────────────────────────────────────────── */}
      <main className="py-14 px-6 md:px-12 lg:px-20 bg-nx-alt/45">
        <div className="max-w-6xl mx-auto space-y-12">
          {articles.length > 0 ? (
            <>
              {featured && (
                <section aria-label="Featured Research Note">
                  <ArticleCard article={featured} featured />
                </section>
              )}

              {remaining.length > 0 && (
                <section aria-label="Research Notes Index" className="space-y-6">
                  {/* Structured Journal Index Rows on Desktop + Cards on Mobile */}
                  <div className="rounded-xl border border-black/10 bg-white divide-y divide-black/8 overflow-hidden">
                    {remaining.map((article) => (
                      <Link
                        key={article._id}
                        href={getArticlePath(article.series, article.slug)}
                        className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 p-5 sm:p-6 hover:bg-nx-alt/55 transition-colors items-start"
                      >
                        <div className="md:col-span-3 space-y-2 text-xs text-black/60 tabular-nums">
                          <div className="font-mono text-nx-ink/80">
                            <time dateTime={article.publishedAt}>
                              {formatEditorialDate(article.publishedAt)}
                            </time>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            <EvidenceBasisPill basis={article.evidenceBasis} compact />
                            {article.categories?.[0] && (
                              <span className="px-2 py-0.5 rounded bg-nx-alt border border-black/8 text-[11px] text-black/70">
                                {article.categories[0].title}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="md:col-span-7 space-y-2">
                          <h2
                            className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-nx-ink group-hover:text-nx-accent transition-colors leading-snug"
                            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                          >
                            {article.title}
                          </h2>
                          <p className="text-sm text-black/65 leading-relaxed line-clamp-2">
                            {article.excerpt}
                          </p>
                          <div className="text-xs text-black/55 pt-1">
                            {article.author?.name || "Nexus Research"}
                            {article.author?.role ? ` · ${article.author.role}` : ""}
                          </div>
                        </div>

                        <div className="md:col-span-2 flex md:flex-col md:items-end justify-between gap-2 text-xs">
                          <span className="font-mono text-[11px] text-black/50 tabular-nums">
                            {article.readingTimeMinutes} min read
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium text-nx-accent">
                            <span>Read note</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : (
            <section className="rounded-xl border border-black/10 bg-white p-8 sm:p-12 space-y-4">
              <h2
                className="text-2xl font-medium tracking-tight text-nx-ink"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                {activeCategorySlug
                  ? "No Research Notes match this topic yet."
                  : "Research Notes are in technical review."}
              </h2>
              <p className="text-sm text-black/65 leading-relaxed max-w-2xl">
                {activeCategorySlug
                  ? "Try clearing the filter or browsing all Nexus Insights."
                  : "Technical notes are published here once experiments, benchmarks, and citations complete review."}
              </p>
              <div className="pt-2">
                <Link
                  href={activeCategorySlug ? "/insights/research-notes" : "/insights"}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent hover:underline underline-offset-4"
                >
                  <span>
                    {activeCategorySlug ? "Show all Research Notes" : "Return to Nexus Insights"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
