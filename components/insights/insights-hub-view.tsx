import React from "react"
import Link from "next/link"
import { ArrowRight, FlaskConical, Rss, TrendingUp } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackToTop } from "@/components/shared-ui"
import type { InsightsArticleSummary, InsightsCategory } from "@/sanity/lib/types"
import { ArticleCard } from "./article-card"
import { DraftModeBanner } from "./draft-mode-banner"

interface InsightsHubViewProps {
  allArticles: InsightsArticleSummary[]
  researchArticles: InsightsArticleSummary[]
  businessArticles: InsightsArticleSummary[]
  categories: InsightsCategory[]
  activeCategorySlug?: string
  isDraftMode?: boolean
}

export function InsightsHubView({
  allArticles,
  researchArticles,
  businessArticles,
  categories,
  activeCategorySlug,
  isDraftMode = false,
}: InsightsHubViewProps) {
  const featuredArticle =
    !activeCategorySlug
      ? allArticles.find((a) => a.featured) ?? allArticles[0] ?? null
      : null

  const displayedResearch = researchArticles.slice(0, 3)
  const displayedBusiness = businessArticles.slice(0, 3)

  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-nx-accent/15 selection:text-nx-ink">
      <MobileNav />
      {isDraftMode && <DraftModeBanner />}

      {/* ── EDITORIAL MASTHEAD ─────────────────────────────────────────────── */}
      <header className="pt-36 pb-14 px-6 md:px-12 lg:px-20 border-b border-black/8 bg-white">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <h1
                className="text-4xl sm:text-5xl md:text-[54px] font-light tracking-[-0.03em] text-nx-ink leading-[1.06] text-balance"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                Nexus Insights
              </h1>
              <p className="text-base sm:text-lg text-nx-ink-2 font-light leading-relaxed max-w-[60ch]">
                The official publication of Nexus Research—technical engineering notes and
                pragmatic business analysis on applied AI in real-world operations.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
              <Link
                href="/insights/research-notes"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-black/12 bg-white text-xs font-medium text-nx-ink hover:border-black/30 hover:bg-nx-alt transition-colors"
              >
                <FlaskConical className="w-3.5 h-3.5 text-nx-ink/70" aria-hidden="true" />
                <span>Research Notes</span>
              </Link>
              <Link
                href="/insights/business-insights"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-black/12 bg-white text-xs font-medium text-nx-ink hover:border-black/30 hover:bg-nx-alt transition-colors"
              >
                <TrendingUp className="w-3.5 h-3.5 text-nx-accent" aria-hidden="true" />
                <span>Business Insights</span>
              </Link>
              <a
                href="/insights/rss.xml"
                aria-label="Nexus Insights RSS Feed"
                title="Subscribe via RSS"
                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] min-w-[42px] px-3 py-2 rounded-xl border border-black/12 bg-white text-xs font-medium text-black/65 hover:text-nx-ink hover:border-black/30 hover:bg-nx-alt transition-colors"
              >
                <Rss className="w-3.5 h-3.5" aria-hidden="true" />
                <span>RSS</span>
              </a>
            </div>
          </div>

          {/* Two Distinct Publication Entry Points */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <Link
              href="/insights/research-notes"
              className="group p-6 sm:p-7 rounded-xl border border-black/12 bg-white hover:border-black/30 transition-colors flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-black/55">
                  <span className="inline-flex items-center gap-2 font-medium text-nx-ink">
                    <FlaskConical className="w-4 h-4 text-nx-ink/75" aria-hidden="true" />
                    <span>Technical Journal</span>
                  </span>
                  <span className="font-mono tabular-nums text-[11px]">
                    {researchArticles.length}{" "}
                    {researchArticles.length === 1 ? "note" : "notes"}
                  </span>
                </div>
                <h2
                  className="text-xl sm:text-2xl font-medium tracking-[-0.015em] text-nx-ink group-hover:text-nx-accent transition-colors"
                  style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                >
                  Nexus Research Notes
                </h2>
                <p className="text-sm text-black/65 leading-relaxed">
                  Architecture evaluations, systems benchmarks, evaluation methodology, and
                  cited findings for engineers, researchers, and technical teams.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent">
                <span>Browse Research Notes archive</span>
                <ArrowRight
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </Link>

            <Link
              href="/insights/business-insights"
              className="group p-6 sm:p-7 rounded-2xl border border-black/8 bg-nx-alt/80 hover:border-black/22 hover:bg-nx-alt transition-colors flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-black/55">
                  <span className="inline-flex items-center gap-2 font-medium text-nx-ink">
                    <TrendingUp className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                    <span>Executive Magazine</span>
                  </span>
                  <span className="font-mono tabular-nums text-[11px]">
                    {businessArticles.length}{" "}
                    {businessArticles.length === 1 ? "article" : "articles"}
                  </span>
                </div>
                <h2
                  className="text-xl sm:text-2xl font-light tracking-[-0.015em] text-nx-ink group-hover:text-nx-accent transition-colors"
                  style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                >
                  Nexus Business Insights
                </h2>
                <p className="text-sm text-black/65 leading-relaxed">
                  Operational strategy, workflow economics, governance lessons, and practical
                  examples for business owners and decision-makers.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent">
                <span>Browse Business Insights archive</span>
                <ArrowRight
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </div>

          {/* Topic Filter Strip (when categories exist) */}
          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-black/8">
              <span className="text-xs text-black/50 mr-1">Filter by topic:</span>
              <Link
                href="/insights"
                className={`min-h-[34px] px-3 py-1 rounded-full text-xs inline-flex items-center transition-colors ${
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
                  href={`/insights?category=${encodeURIComponent(cat.slug)}`}
                  className={`min-h-[34px] px-3 py-1 rounded-full text-xs inline-flex items-center transition-colors ${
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

      {/* ── MAIN PUBLICATION CONTENT ───────────────────────────────────────── */}
      <main className="py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {allArticles.length > 0 ? (
            <>
              {/* Featured Article Spotlight */}
              {featuredArticle && (
                <section aria-labelledby="featured-heading" className="space-y-5">
                  <div className="flex items-baseline justify-between gap-4 border-b border-black/8 pb-3">
                    <h2
                      id="featured-heading"
                      className="text-lg font-medium tracking-tight text-nx-ink"
                      style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                    >
                      Featured Edition
                    </h2>
                    <span className="text-xs text-black/50">Editor&apos;s selection</span>
                  </div>
                  <ArticleCard article={featuredArticle} featured />
                </section>
              )}

              {/* Filtered View (when a topic filter is active) */}
              {activeCategorySlug ? (
                <section className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/8 pb-3">
                    <h2
                      className="text-2xl font-light tracking-tight text-nx-ink"
                      style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                    >
                      Matching articles ({allArticles.length})
                    </h2>
                    <Link
                      href="/insights"
                      className="text-xs font-medium text-nx-accent hover:underline underline-offset-4"
                    >
                      Clear filter
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {allArticles.map((article) => (
                      <ArticleCard key={article._id} article={article} />
                    ))}
                  </div>
                </section>
              ) : (
                <>
                  {/* Latest Research Notes Band */}
                  {displayedResearch.length > 0 && (
                    <section
                      aria-labelledby="latest-research-heading"
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/10 pb-3.5">
                        <div className="space-y-1">
                          <h2
                            id="latest-research-heading"
                            className="text-2xl sm:text-[26px] font-medium tracking-[-0.015em] text-nx-ink"
                            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                          >
                            Latest Research Notes
                          </h2>
                          <p className="text-xs sm:text-sm text-black/60">
                            Technical evaluations, systems architecture, and cited benchmarks.
                          </p>
                        </div>
                        <Link
                          href="/insights/research-notes"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent hover:underline underline-offset-4 shrink-0"
                        >
                          <span>All Research Notes</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>

                      <div
                        className={`grid gap-6 ${
                          displayedResearch.length === 1
                            ? "grid-cols-1 md:grid-cols-2"
                            : displayedResearch.length === 2
                              ? "grid-cols-1 md:grid-cols-2"
                              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                        }`}
                      >
                        {displayedResearch.map((article) => (
                          <ArticleCard
                            key={article._id}
                            article={article}
                            variant="research"
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Latest Business Insights Band */}
                  {displayedBusiness.length > 0 && (
                    <section
                      aria-labelledby="latest-business-heading"
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/10 pb-3.5">
                        <div className="space-y-1">
                          <h2
                            id="latest-business-heading"
                            className="text-2xl sm:text-[26px] font-light tracking-[-0.015em] text-nx-ink"
                            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                          >
                            Latest Business Insights
                          </h2>
                          <p className="text-xs sm:text-sm text-black/60">
                            Practical strategy, workflow economics, and leadership guidance.
                          </p>
                        </div>
                        <Link
                          href="/insights/business-insights"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent hover:underline underline-offset-4 shrink-0"
                        >
                          <span>All Business Insights</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>

                      <div
                        className={`grid gap-6 ${
                          displayedBusiness.length <= 2
                            ? "grid-cols-1 md:grid-cols-2"
                            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                        }`}
                      >
                        {displayedBusiness.map((article) => (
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
              )}
            </>
          ) : (
            <section className="rounded-2xl border border-black/8 bg-white p-8 sm:p-12 space-y-6">
              <div className="max-w-2xl space-y-3">
                <h2
                  className="text-2xl sm:text-3xl font-light tracking-tight text-nx-ink"
                  style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                >
                  {activeCategorySlug
                    ? "No published articles in this topic yet."
                    : "First editions are currently in editorial review."}
                </h2>
                <p className="text-sm text-black/65 leading-relaxed">
                  {activeCategorySlug
                    ? "Clear the active topic filter or browse either publication archive."
                    : "Nexus Insights publishes original Research Notes and Business Insights only after technical verification and editorial review."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {activeCategorySlug ? (
                  <Link
                    href="/insights"
                    className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-xl bg-nx-ink text-white text-xs font-medium hover:bg-black/85 transition-colors"
                  >
                    <span>Show all insights</span>
                  </Link>
                ) : (
                  <Link
                    href="/solutions/nexus-intelligence"
                    className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium hover:bg-nx-accent-hover transition-colors"
                  >
                    <span>Explore Nexus Intelligence</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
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
