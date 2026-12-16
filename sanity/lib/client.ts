import { createClient, type SanityClient } from "next-sanity"
import { apiVersion, dataset, isSanityConfigured, projectId } from "../env"

/**
 * Public read-only Sanity client.
 * - Uses Sanity's CDN (`useCdn: true`)
 * - Strictly enforces `perspective: "published"`
 * - Carries NO authentication token, making it impossible to read drafts
 *   or private content on public routes.
 */
export const publicClient: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: "published",
    })
  : null
