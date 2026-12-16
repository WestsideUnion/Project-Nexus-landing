import { revalidatePath, revalidateTag } from "next/cache"
import { NextRequest, NextResponse } from "next/server"
import { parseBody } from "next-sanity/webhook"

interface SanityWebhookPayload {
  _id?: string
  _type?: string
  series?: string
  slug?: {
    current?: string
  }
}

const VALID_SERIES = new Set(["research-notes", "business-insights"])

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET?.trim()

  if (!secret) {
    return NextResponse.json(
      { error: "Revalidation webhook secret is not configured." },
      { status: 500 }
    )
  }

  try {
    const { isValidSignature, body } = await parseBody<SanityWebhookPayload>(
      request,
      secret
    )

    if (!isValidSignature) {
      return NextResponse.json(
        { error: "Invalid webhook signature." },
        { status: 401 }
      )
    }

    if (!body?._type) {
      return NextResponse.json(
        { error: "Missing document type in webhook payload." },
        { status: 400 }
      )
    }

    const revalidatedTags: string[] = ["insights", body._type]
    const revalidatedPaths: string[] = [
      "/",
      "/insights",
      "/insights/research-notes",
      "/insights/business-insights",
      "/insights/rss.xml",
      "/sitemap.xml",
    ]

    if (body._type === "article") {
      const series = body.series && VALID_SERIES.has(body.series) ? body.series : null
      const slug = body.slug?.current

      if (series) {
        revalidatedTags.push(`series:${series}`)
        if (slug) {
          revalidatedTags.push(`article:${series}:${slug}`)
          revalidatedPaths.push(`/insights/${series}/${slug}`)
        }
      }
    }

    for (const tag of revalidatedTags) {
      revalidateTag(tag, { expire: 0 })
    }

    for (const path of revalidatedPaths) {
      revalidatePath(path)
    }

    return NextResponse.json({
      revalidated: true,
      tags: revalidatedTags,
      paths: revalidatedPaths,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[Nexus Insights] Revalidation webhook error:", error)
    return NextResponse.json(
      { error: "Failed to process revalidation webhook." },
      { status: 500 }
    )
  }
}
