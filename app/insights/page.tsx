import React from "react"
import type { Metadata } from "next"
import { draftMode } from "next/headers"
import { getArticles, getCategories } from "@/sanity/lib/fetch"
import { InsightsIndexView } from "@/components/insights/insights-index-view"

export const metadata: Metadata = {
  title: "Nexus Insights | Research Notes & Business Insights",
  description:
    "The official editorial publication of Nexus Research: technical Research Notes on applied AI systems and Business Insights on operational transformation.",
  openGraph: {
    title: "Nexus Insights | Research Notes & Business Insights",
    description:
      "The official editorial publication of Nexus Research: technical Research Notes on applied AI systems and Business Insights on operational transformation.",
    type: "website",
    siteName: "Nexus Insights",
  },
}

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const dm = await draftMode()
  const activeCategory = typeof category === "string" ? category.trim() : ""

  const [articles, categories] = await Promise.all([
    getArticles({
      category: activeCategory || undefined,
      preview: dm.isEnabled,
    }),
    getCategories(),
  ])

  return (
    <InsightsIndexView
      activeSeries="all"
      eyebrow="NEXUS INSIGHTS"
      title="Research, systems, and strategy for practical AI in business."
      description="The official editorial publication of Nexus Research—combining deep technical Research Notes with pragmatic Business Insights for modern operators."
      articles={articles}
      categories={categories}
      activeCategorySlug={activeCategory || undefined}
      isDraftMode={dm.isEnabled}
    />
  )
}
