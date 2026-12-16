import React from "react"
import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"
import type { InsightsArticleSummary } from "@/sanity/lib/types"
import { ArticleCard } from "./article-card"

export function LatestInsightsSection({
  articles,
}: {
  articles: InsightsArticleSummary[]
}) {
  const displayed = Array.isArray(articles) ? articles.slice(0, 3) : []

  return (
    <section
      id="latest-insights"
      aria-labelledby="latest-insights-heading"
      className="scroll-mt-24 py-20 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-white"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/8 pb-5">
          <div className="space-y-2 max-w-xl">
            <h2
              id="latest-insights-heading"
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-[-0.02em] leading-[1.1]"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Latest Insights
            </h2>
            <p className="text-sm text-black/62 leading-relaxed">
              Research Notes and Business Insights from Nexus Research on practical AI systems
              and modern business operations.
            </p>
          </div>

          <Link
            href="/insights"
            className="shrink-0 inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-black/15 text-xs font-medium text-nx-ink hover:border-black/35 hover:bg-nx-alt transition-colors"
          >
            <span>Explore All Insights</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {displayed.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayed.map((article) => (
              <ArticleCard key={article._id} article={article} variant="compact" />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-black/8 bg-nx-alt/60 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 max-w-xl">
              <div className="w-9 h-9 rounded-xl bg-white border border-black/8 flex items-center justify-center shrink-0 mt-0.5">
                <BookOpen className="w-4 h-4 text-nx-accent" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-medium text-nx-ink">
                  Nexus Insights — Research Notes &amp; Business Insights
                </div>
                <p className="text-xs text-black/65 leading-relaxed">
                  Our official publication covering technical AI research and operational
                  business strategy. New editions publish after editorial review.
                </p>
              </div>
            </div>
            <Link
              href="/insights"
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent hover:underline underline-offset-4"
            >
              <span>Visit Nexus Insights</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
