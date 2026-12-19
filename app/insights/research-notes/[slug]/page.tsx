import React from "react"
import type { Metadata } from "next"
import { draftMode } from "next/headers"
import { notFound } from "next/navigation"
import { getArticleBySlug, getPublishedArticleSlugs } from "@/sanity/lib/fetch"
import { buildArticleMetadata } from "@/sanity/lib/metadata"
import { ResearchArticleView } from "@/components/insights/research-article-view"

export const revalidate = 60
export const dynamicParams = true

export async function generateStaticParams() {
  const slugs = await getPublishedArticleSlugs("research-notes")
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
    series: "research-notes",
    slug,
    preview: dm.isEnabled,
  })
  return buildArticleMetadata(article, "research-notes", dm.isEnabled)
}

export default async function ResearchNoteArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const dm = await draftMode()
  const article = await getArticleBySlug({
    series: "research-notes",
    slug,
    preview: dm.isEnabled,
  })

  if (!article) {
    notFound()
  }

  return <ResearchArticleView article={article} isDraftMode={dm.isEnabled} />
}
