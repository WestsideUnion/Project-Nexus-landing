import React from "react"
import type { Metadata } from "next"
import { draftMode } from "next/headers"
import { getArticles, getCategories } from "@/sanity/lib/fetch"
import { InsightsIndexView } from "@/components/insights/insights-index-view"

export const metadata: Metadata = {
  title: "Nexus Research Notes | Nexus Insights",
  description:
    "Technical research, model architecture evaluations, systems benchmarks, and applied AI engineering notes from Nexus Research.",
  openGraph: {
    title: "Nexus Research Notes | Nexus Insights",
    description:
      "Technical research, model architecture evaluations, systems benchmarks, and applied AI engineering notes from Nexus Research.",
    type: "website",
    siteName: "Nexus Insights",
  },
}

export default async function ResearchNotesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const dm = await draftMode()
  const activeCategory = typeof category === "string" ? category.trim() : ""

  const [articles, categories] = await Promise.all([
    getArticles({
      series: "research-notes",
      category: activeCategory || undefined,
      preview: dm.isEnabled,
    }),
    getCategories({ series: "research-notes" }),
  ])

  return (
    <InsightsIndexView
      activeSeries="research-notes"
      eyebrow="NEXUS RESEARCH NOTES"
      title="Technical research and applied AI systems notes."
      description="In-depth architecture notes, empirical evaluations, memory and orchestration benchmarks, and field-tested engineering findings from Nexus Research."
      articles={articles}
      categories={categories}
      activeCategorySlug={activeCategory || undefined}
      isDraftMode={dm.isEnabled}
    />
  )
}
