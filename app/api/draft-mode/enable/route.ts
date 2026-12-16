import { defineEnableDraftMode } from "next-sanity/draft-mode"
import { getPreviewClient } from "@/sanity/lib/server-client"

export async function GET(request: Request) {
  const client = getPreviewClient()

  if (!client) {
    return new Response(
      "Draft preview is unavailable: Sanity CMS read credentials are not configured.",
      { status: 503 }
    )
  }

  const handler = defineEnableDraftMode({ client })
  return handler.GET(request)
}
