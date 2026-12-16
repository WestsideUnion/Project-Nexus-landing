import React from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, TrendingUp } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackToTop } from "@/components/shared-ui"
import type { InsightsArticleSummary, InsightsCategory } from "@/sanity/lib/types"
import { ArticleCard } from "./article-card"
import { DraftModeBanner } from "./draft-mode-banner"

interface BusinessArchiveViewProps {
  articles: InsightsArticleSummary[]
  categories: InsightsCategory[]
  activeCategorySlug?: string
  isDraftMode?: boolean
}

export function BusinessArchiveView({
  articles,
  categories,
  activeCategorySlug,
  isDraftMode = false,
}: BusinessArchiveViewProps) {
  const leadArticle =
    !activeCategorySlug
      ? articles.find((a) => a.featured) ?? articles[0] ?? null
      : null
  const gridArticles = leadArticle
    ? articles.filter((a) => a._id !== leadArticle._id)
    : articles

  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-nx-accent/15 selection:text-nx-ink">
      <MobileNav />
      {isDraftMode && <DraftModeBanner />}

      {/* ── MAGAZINE MASTHEAD ──────────────────────────────────────────────── */}
      <header className="pt-36 pb-14 px-6 md:px-12 lg:px-20 border-b border-black/8 bg-white">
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
              href="/insights/research-notes"
              className="inline-flex items-center gap-1.5 text-nx-accent hover:underline underline-offset-4"
            >
              <span>Switch to Research Notes</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-nx-accent">
              <TrendingUp className="w-4 h-4" aria-hidden="true" />
              <span>Executive Magazine</span>
            </div>
            <h1
              className="text-4xl sm:text-5xl md:text-[54px] font-light tracking-[-0.03em] text-nx-ink leading-[1.06] text-balance"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Nexus Business Insights
            </h1>
            <p className="text-base sm:text-lg text-nx-ink-2 font-light leading-relaxed max-w-[60ch]">
              Clear, jargon-free analysis on workflow operations, customer responsiveness,
              team governance, and practical AI adoption for business owners and managers.
            </p>
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-black/8">
              <span className="text-xs text-black/50 mr-1">Topic:</span>
              <Link
                href="/insights/business-insights"
                className={`min-h-[34px] px-3.5 py-1 rounded-full text-xs inline-flex items-center transition-colors ${
                  !activeCategorySlug
                    ? "bg-nx-ink text-white font-medium"
                    : "bg-nx-alt text-black/70 hover:text-nx-ink"
                }`}
              >
                All topics
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  href={`/insights/business-insights?category=${encodeURIComponent(cat.slug)}`}
                  className={`min-h-[34px] px-3.5 py-1 rounded-full text-xs inline-flex items-center transition-colors ${
                    activeCategorySlug === cat.slug
                      ? "bg-nx-ink text-white font-medium"
                      : "bg-nx-alt text-black/70 hover:text-nx-ink"
                  }`}
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* ── MAGAZINE ARCHIVE GRID ──────────────────────────────────────────── */}
      <main className="py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto space-y-12">
          {articles.length > 0 ? (
            <>
              {leadArticle && (
                <section aria-label="Featured Business Insight">
                  <ArticleCard article={leadArticle} featured />
                </section>
              )}

              {gridArticles.length > 0 && (
                <section aria-label="Business Insights Articles" className="space-y-6">
                  <div className="flex items-baseline justify-between gap-4 border-b border-black/8 pb-3">
                    <h2
                      className="text-xl font-light tracking-tight text-nx-ink"
                      style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                    >
                      {activeCategorySlug ? "Matching articles" : "More Business Insights"}
                    </h2>
                    <span className="text-xs text-black/50 tabular-nums">
                      {gridArticles.length}{" "}
                      {gridArticles.length === 1 ? "article" : "articles"}
                    </span>
                  </div>

                  <div
                    className={`grid gap-6 ${
                      gridArticles.length <= 2
                        ? "grid-cols-1 md:grid-cols-2"
                        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                    }`}
                  >
                    {gridArticles.map((article) => (
                      <ArticleCard
                        key={article._id}
                        article={article}
                        variant="business"
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : (
            <section className="rounded-2xl border border-black/8 bg-white p-8 sm:p-12 space-y-4">
              <h2
                className="text-2xl font-light tracking-tight text-nx-ink"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                {activeCategorySlug
                  ? "No Business Insights match this topic yet."
                  : "Upcoming Business Insights are in preparation."}
              </h2>
              <p className="text-sm text-black/65 leading-relaxed max-w-2xl">
                {activeCategorySlug
                  ? "Clear the active topic filter or browse all Nexus Insights."
                  : "Practical operational guides and industry analyses will appear here once editorial review is complete."}
              </p>
              <div className="pt-2">
                <Link
                  href={activeCategorySlug ? "/insights/business-insights" : "/insights"}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent hover:underline underline-offset-4"
                >
                  <span>
                    {activeCategorySlug
                      ? "Show all Business Insights"
                      : "Return to Nexus Insights"}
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
