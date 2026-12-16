import React from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, FlaskConical, TrendingUp } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackToTop, Tag } from "@/components/shared-ui"
import { INSIGHTS_SERIES, type InsightsSeriesSlug } from "@/sanity/env"
import type { InsightsArticleSummary, InsightsCategory } from "@/sanity/lib/types"
import { ArticleCard } from "./article-card"
import { DraftModeBanner } from "./draft-mode-banner"

interface InsightsIndexViewProps {
  activeSeries: "all" | InsightsSeriesSlug
  eyebrow: string
  title: string
  description: string
  articles: InsightsArticleSummary[]
  categories: InsightsCategory[]
  activeCategorySlug?: string
  isDraftMode?: boolean
}

export function InsightsIndexView({
  activeSeries,
  eyebrow,
  title,
  description,
  articles,
  categories,
  activeCategorySlug,
  isDraftMode = false,
}: InsightsIndexViewProps) {
  const featuredArticle = articles.find((a) => a.featured) ?? null
  const remainingArticles = featuredArticle
    ? articles.filter((a) => a._id !== featuredArticle._id)
    : articles

  const basePath =
    activeSeries === "all" ? "/insights" : `/insights/${activeSeries}`

  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      <MobileNav />
      {isDraftMode && <DraftModeBanner />}

      {/* ── EDITORIAL MASTHEAD ─────────────────────────────────────────────── */}
      <section className="pt-36 pb-14 px-6 md:px-12 lg:px-20 border-b border-black/6 bg-white">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="max-w-3xl space-y-4">
            <Tag>{eyebrow}</Tag>
            <h1
              className="text-4xl sm:text-5xl font-light tracking-tight text-nx-ink leading-[1.08] text-balance"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              {title}
            </h1>
            <p className="text-sm sm:text-base text-black/65 leading-relaxed font-light max-w-2xl">
              {description}
            </p>
          </div>

          {/* Series Navigation Tabs */}
          <div
            className="flex flex-wrap items-center gap-2 pt-2"
            role="navigation"
            aria-label="Insights Publications"
          >
            <Link
              href="/insights"
              aria-current={activeSeries === "all" ? "page" : undefined}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-colors border ${
                activeSeries === "all"
                  ? "bg-nx-ink text-white border-nx-ink"
                  : "bg-nx-alt text-black/75 border-black/8 hover:border-black/20 hover:text-nx-ink"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Insights</span>
            </Link>

            {INSIGHTS_SERIES.map((series) => {
              const isCurrent = activeSeries === series.value
              const Icon = series.value === "research-notes" ? FlaskConical : TrendingUp
              return (
                <Link
                  key={series.value}
                  href={series.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-colors border ${
                    isCurrent
                      ? "bg-nx-ink text-white border-nx-ink"
                      : "bg-nx-alt text-black/75 border-black/8 hover:border-black/20 hover:text-nx-ink"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{series.title}</span>
                </Link>
              )
            })}
          </div>

          {/* Optional Category Filter Bar (shown only when categories exist) */}
          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-black/6">
              <span className="text-[11px] font-mono uppercase tracking-widest text-black/45 mr-1">
                Topics:
              </span>
              <Link
                href={basePath}
                className={`px-3 py-1 rounded-full text-xs transition-colors ${
                  !activeCategorySlug
                    ? "bg-nx-accent-soft text-nx-accent font-medium"
                    : "bg-black/4 text-black/65 hover:text-nx-ink"
                }`}
              >
                All Topics
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  href={`${basePath}?category=${encodeURIComponent(cat.slug)}`}
                  className={`px-3 py-1 rounded-full text-xs transition-colors ${
                    activeCategorySlug === cat.slug
                      ? "bg-nx-accent-soft text-nx-accent font-medium"
                      : "bg-black/4 text-black/65 hover:text-nx-ink"
                  }`}
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── MAIN EDITORIAL CONTENT ─────────────────────────────────────────── */}
      <main className="py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto space-y-12">
          {articles.length > 0 ? (
            <>
              {featuredArticle && (
                <section aria-label="Featured Article">
                  <ArticleCard article={featuredArticle} featured />
                </section>
              )}

              {remainingArticles.length > 0 && (
                <section aria-label="Published Articles" className="space-y-6">
                  {featuredArticle && (
                    <div className="flex items-center justify-between border-b border-black/8 pb-3">
                      <h2 className="text-xs font-mono uppercase tracking-widest text-black/55">
                        Latest Publications
                      </h2>
                      <span className="text-xs font-mono text-black/45">
                        {remainingArticles.length}{" "}
                        {remainingArticles.length === 1 ? "article" : "articles"}
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {remainingArticles.map((article) => (
                      <ArticleCard key={article._id} article={article} />
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : (
            /* Clean Editorial Empty State — no placeholder articles */
            <section className="rounded-3xl border border-black/8 bg-white p-8 sm:p-12 space-y-8">
              <div className="max-w-2xl space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-widest text-nx-accent">
                  Editorial Publication
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-light tracking-tight text-nx-ink leading-snug"
                  style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                >
                  {activeCategorySlug
                    ? "No published articles in this topic yet."
                    : "First editions are in editorial preparation."}
                </h2>
                <p className="text-sm text-black/65 leading-relaxed">
                  {activeCategorySlug
                    ? "Try clearing the active topic filter or browse another Nexus Insights publication series."
                    : "Nexus Insights is the official editorial publication of Nexus Research. Articles are published only after technical and editorial review."}
                </p>
                {activeCategorySlug && (
                  <div className="pt-2">
                    <Link
                      href={basePath}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent hover:underline underline-offset-4"
                    >
                      <span>View all topics</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>

              {activeSeries === "all" && !activeCategorySlug && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-black/6">
                  {INSIGHTS_SERIES.map((series) => {
                    const Icon =
                      series.value === "research-notes" ? FlaskConical : TrendingUp
                    return (
                      <Link
                        key={series.value}
                        href={series.href}
                        className="group p-6 rounded-2xl bg-nx-alt border border-black/7 hover:border-black/20 transition-all space-y-3"
                      >
                        <div className="w-9 h-9 rounded-xl bg-white border border-black/8 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-nx-ink/80" aria-hidden="true" />
                        </div>
                        <div className="space-y-1.5">
                          <h3 className="text-base font-medium text-nx-ink group-hover:text-nx-accent transition-colors flex items-center gap-1.5">
                            <span>{series.title}</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform"
                              aria-hidden="true"
                            />
                          </h3>
                          <p className="text-xs text-black/60 leading-relaxed">
                            {series.description}
                          </p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              )}

              <div className="pt-4 border-t border-black/6 flex flex-wrap items-center gap-3">
                <Link
                  href="/solutions/nexus-intelligence"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium uppercase tracking-wider hover:bg-nx-accent-hover transition-colors"
                >
                  <span>Explore Nexus Intelligence</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-black/15 text-nx-ink text-xs font-medium uppercase tracking-wider hover:border-black/35 hover:bg-nx-alt transition-colors"
                >
                  <span>Talk to Westside Union</span>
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
