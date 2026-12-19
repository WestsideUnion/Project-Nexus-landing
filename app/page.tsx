import React from "react"
import { HomePageClient } from "@/components/home-page-client"
import { getArticles } from "@/sanity/lib/fetch"

export const revalidate = 60

export default async function HomePage() {
  // Strictly published articles only (never drafts) for the public homepage
  const latestInsights = await getArticles({
    limit: 3,
    orderByDateOnly: true,
    preview: false,
  })

  return <HomePageClient latestInsights={latestInsights} />
}
