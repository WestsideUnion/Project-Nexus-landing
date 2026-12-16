import { createClient, type SanityClient } from "next-sanity"
import { apiVersion, dataset, isSanityConfigured, projectId } from "../env"

/**
 * Public read-only Sanity client.
 * - Uses `useCdn: false` because Next.js Data Cache (`revalidate: 300` + on-demand
 *   webhook `revalidateTag`) already caches every public query at the Vercel layer.
 *   Reading directly from Content Lake on cache fills guarantees that published,
 *   edited, and unpublished articles take effect immediately with zero APICDN lag.
 * - Strictly enforces `perspective: "published"`
 * - Carries NO authentication token, making it impossible to read drafts
 *   or private content on public routes.
 */
export const publicClient: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      perspective: "published",
    })
  : null
