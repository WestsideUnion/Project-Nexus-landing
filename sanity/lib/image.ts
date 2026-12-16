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
  if (!builder) {
    return source.asset.url ?? null
  }

  let img = builder.image(source).auto("format")
  if (options?.width) img = img.width(options.width)
  if (options?.height) img = img.height(options.height)
  if (options?.quality) img = img.quality(options.quality)

  return img.url()
}
