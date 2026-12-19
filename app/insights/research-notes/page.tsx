import React from "react"
import type { Metadata } from "next"
import { draftMode } from "next/headers"
import { getArticles, getCategories } from "@/sanity/lib/fetch"
import { ResearchArchiveView } from "@/components/insights/research-archive-view"

export const revalidate = 60

export const metadata: Metadata = {
  title: "Nexus Research Notes | Nexus Insights",
  description:
    "Technical research, model architecture evaluations, systems benchmarks, and applied AI engineering notes from Nexus Research.",
  alternates: {
    canonical: "/insights/research-notes",
    types: {
      "application/rss+xml": "/insights/rss.xml?series=research-notes",
    },
  },
  openGraph: {
    title: "Nexus Research Notes | Nexus Insights",
    description:
      "Technical research, model architecture evaluations, systems benchmarks, and applied AI engineering notes from Nexus Research.",
    type: "website",
    url: "/insights/research-notes",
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
    <ResearchArchiveView
      articles={articles}
      categories={categories}
      activeCategorySlug={activeCategory || undefined}
      isDraftMode={dm.isEnabled}
    />
  )
}
