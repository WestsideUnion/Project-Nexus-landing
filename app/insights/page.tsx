import React from "react"
import type { Metadata } from "next"
import { draftMode } from "next/headers"
import { getArticles, getCategories } from "@/sanity/lib/fetch"
import { InsightsHubView } from "@/components/insights/insights-hub-view"

export const revalidate = 60

export const metadata: Metadata = {
  title: "Nexus Insights | Research Notes & Business Insights",
  description:
    "The official editorial publication of Nexus Research: technical Research Notes on applied AI systems and Business Insights on operational transformation.",
  alternates: {
    canonical: "/insights",
    types: {
      "application/rss+xml": "/insights/rss.xml",
    },
  },
  openGraph: {
    title: "Nexus Insights | Research Notes & Business Insights",
    description:
      "The official editorial publication of Nexus Research: technical Research Notes on applied AI systems and Business Insights on operational transformation.",
    type: "website",
    url: "/insights",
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

  const [allArticles, researchArticles, businessArticles, categories] =
    await Promise.all([
      getArticles({
        category: activeCategory || undefined,
        preview: dm.isEnabled,
      }),
      getArticles({
        series: "research-notes",
        preview: dm.isEnabled,
        orderByDateOnly: true,
      }),
      getArticles({
        series: "business-insights",
        preview: dm.isEnabled,
        orderByDateOnly: true,
      }),
      getCategories(),
    ])

  return (
    <InsightsHubView
      allArticles={allArticles}
      researchArticles={researchArticles}
      businessArticles={businessArticles}
      categories={categories}
      activeCategorySlug={activeCategory || undefined}
      isDraftMode={dm.isEnabled}
    />
  )
}
