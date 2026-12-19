import React from "react"
import type { Metadata } from "next"
import { draftMode } from "next/headers"
import { notFound } from "next/navigation"
import { getArticleBySlug, getPublishedArticleSlugs } from "@/sanity/lib/fetch"
import { buildArticleMetadata } from "@/sanity/lib/metadata"
import { BusinessArticleView } from "@/components/insights/business-article-view"

export const revalidate = 60
export const dynamicParams = true

export async function generateStaticParams() {
  const slugs = await getPublishedArticleSlugs("business-insights")
  return slugs.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const dm = await draftMode()
  const article = await getArticleBySlug({
    series: "business-insights",
    slug,
    preview: dm.isEnabled,
  })
  return buildArticleMetadata(article, "business-insights", dm.isEnabled)
}

export default async function BusinessInsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const dm = await draftMode()
  const article = await getArticleBySlug({
    series: "business-insights",
    slug,
    preview: dm.isEnabled,
  })

  if (!article) {
    notFound()
  }

  return <BusinessArticleView article={article} isDraftMode={dm.isEnabled} />
}
