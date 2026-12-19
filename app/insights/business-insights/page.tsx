import React from "react"
import type { Metadata } from "next"
import { draftMode } from "next/headers"
import { getArticles, getCategories } from "@/sanity/lib/fetch"
import { BusinessArchiveView } from "@/components/insights/business-archive-view"

export const revalidate = 60

export const metadata: Metadata = {
  title: "Nexus Business Insights | Nexus Insights",
  description:
    "Operational strategy, industry economics, workflow adoption, and real-world AI deployment lessons for modern businesses.",
  alternates: {
    canonical: "/insights/business-insights",
    types: {
      "application/rss+xml": "/insights/rss.xml?series=business-insights",
    },
  },
  openGraph: {
    title: "Nexus Business Insights | Nexus Insights",
    description:
      "Operational strategy, industry economics, workflow adoption, and real-world AI deployment lessons for modern businesses.",
    type: "website",
    url: "/insights/business-insights",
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
    <BusinessArchiveView
      articles={articles}
      categories={categories}
      activeCategorySlug={activeCategory || undefined}
      isDraftMode={dm.isEnabled}
    />
  )
}
