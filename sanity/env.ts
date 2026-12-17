export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION?.trim() || "2026-01-01"

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production"

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "p5u6yfh9"

export const studioUrl = "/studio"

/**
 * True only when a valid Sanity Project ID and Dataset are configured.
 * Allows local/staging builds to succeed cleanly with graceful empty states
 * before credentials are wired up.
 */
export const isSanityConfigured = Boolean(
  projectId && /^[a-z0-9-]+$/.test(projectId) && dataset
)

export const INSIGHTS_SERIES = [
  {
    value: "research-notes",
    title: "Nexus Research Notes",
    shortTitle: "Research Notes",
    href: "/insights/research-notes",
    description:
      "Technical research, model architecture evaluations, systems benchmarks, and applied AI engineering notes from Nexus Research.",
  },
  {
    value: "business-insights",
    title: "Nexus Business Insights",
    shortTitle: "Business Insights",
    href: "/insights/business-insights",
    description:
      "Operational strategy, industry economics, workflow adoption, and real-world deployment lessons for modern businesses.",
  },
] as const

export type InsightsSeriesSlug = (typeof INSIGHTS_SERIES)[number]["value"]

export function getSeriesMeta(series: string) {
  return INSIGHTS_SERIES.find((s) => s.value === series)
}

export function getArticlePath(series: InsightsSeriesSlug, slug: string): string {
  return `/insights/${series}/${slug}`
}
