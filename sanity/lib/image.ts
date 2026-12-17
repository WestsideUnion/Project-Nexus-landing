import { createImageUrlBuilder } from "@sanity/image-url"
import { dataset, isSanityConfigured, projectId } from "../env"
import type { SanityImageObject } from "./types"

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null

export function urlForImage(
  source: SanityImageObject | null | undefined,
  options?: { width?: number; height?: number; quality?: number }
): string | null {
  if (!source?.asset) return null
  // Preserve native vector rendering for SVG technical diagrams without rasterization
  const rawUrl = source.asset.url
  const isSvg =
    (typeof rawUrl === "string" && rawUrl.toLowerCase().endsWith(".svg")) ||
    (typeof source.asset._ref === "string" && source.asset._ref.endsWith("-svg")) ||
    (typeof source.asset._id === "string" && source.asset._id.endsWith("-svg"))
  if (isSvg && rawUrl) {
    return rawUrl
  }
  if (!builder) {
    return rawUrl ?? null
  }

  let img = builder.image(source).auto("format")
  if (options?.width) img = img.width(options.width)
  if (options?.height) img = img.height(options.height)
  if (options?.quality) img = img.quality(options.quality)

  return img.url()
}

/**
 * Generates a 1200x630 cropped JPEG URL specifically for Open Graph, LinkedIn,
 * Facebook, X, and RSS enclosures (crawlers reliably parse JPEG where WebP/AVIF
 * can be rejected).
 */
export function urlForOgImage(
  source: SanityImageObject | null | undefined
): string | null {
  if (!source?.asset) return null
  if (!builder) {
    return source.asset.url ?? null
  }

  return builder
    .image(source)
    .width(1200)
    .height(630)
    .fit("crop")
    .format("jpg")
    .quality(85)
    .url()
}
