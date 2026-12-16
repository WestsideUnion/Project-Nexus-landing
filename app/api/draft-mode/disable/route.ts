import { draftMode } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

function getSafeRedirectPath(raw: string | null): string {
  if (!raw) return "/insights"
  // Prevent open redirects: allow only relative paths starting with a single "/"
  if (!raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return "/insights"
  }
  return raw
}

export async function GET(request: NextRequest) {
  const dm = await draftMode()
  dm.disable()

  const redirectPath = getSafeRedirectPath(request.nextUrl.searchParams.get("redirect"))
  return NextResponse.redirect(new URL(redirectPath, request.url))
}

export async function POST(request: NextRequest) {
  const dm = await draftMode()
  dm.disable()

  const redirectPath = getSafeRedirectPath(request.nextUrl.searchParams.get("redirect"))
  return NextResponse.json({ disabled: true, redirect: redirectPath })
}
