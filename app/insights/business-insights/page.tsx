import React from "react"
import type { Metadata } from "next"
import { draftMode } from "next/headers"
import { getArticles, getCategories } from "@/sanity/lib/fetch"
import { InsightsIndexView } from "@/components/insights/insights-index-view"

export const metadata: Metadata = {
  title: "Nexus Business Insights | Nexus Insights",
  description:
    "Operational strategy, industry economics, workflow adoption, and real-world AI deployment lessons for modern businesses.",
  openGraph: {
    title: "Nexus Business Insights | Nexus Insights",
    description:
      "Operational strategy, industry economics, workflow adoption, and real-world AI deployment lessons for modern businesses.",
    type: "website",
    siteName: "Nexus Insights",
  },
}

export default async function BusinessInsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const dm = await draftMode()
  const activeCategory = typeof category === "string" ? category.trim() : ""

  const [articles, categories] = await Promise.all([
    getArticles({
      series: "business-insights",
      category: activeCategory || undefined,
      preview: dm.isEnabled,
    }),
    getCategories({ series: "business-insights" }),
  ])

  return (
    <InsightsIndexView
      activeSeries="business-insights"
      eyebrow="NEXUS BUSINESS INSIGHTS"
      title="Operational strategy and industry analysis for business leaders."
      description="Pragmatic analysis on managed AI adoption, workflow economics, governance, and measurable outcomes across real-world service and multi-location businesses."
      articles={articles}
      categories={categories}
      activeCategorySlug={activeCategory || undefined}
      isDraftMode={dm.isEnabled}
    />
  )
}
