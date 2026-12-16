import "server-only"

import { createClient, type SanityClient } from "next-sanity"
import { apiVersion, dataset, isSanityConfigured, projectId, studioUrl } from "../env"

/**
 * Server-only Sanity client for authenticated Draft Mode previews.
 * Uses a read-only Viewer token (`SANITY_API_READ_TOKEN`) that is never
 * exposed to client bundles (`server-only` enforces this at build time).
 */
export function getPreviewClient(): SanityClient | null {
  const token = process.env.SANITY_API_READ_TOKEN?.trim()
  if (!isSanityConfigured || !token) {
    return null
  }

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    token,
    perspective: "drafts",
    stega: {
      enabled: true,
      studioUrl,
    },
  })
}

export function isPreviewConfigured(): boolean {
  return Boolean(isSanityConfigured && process.env.SANITY_API_READ_TOKEN?.trim())
}
