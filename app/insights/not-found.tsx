import React from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"

export default function InsightsNotFound() {
  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen flex flex-col font-sans antialiased">
      <MobileNav />
      <main className="flex-1 flex items-center justify-center px-6 pt-32 pb-20">
        <div className="max-w-lg w-full rounded-3xl border border-black/8 bg-white p-8 sm:p-10 text-center space-y-5 shadow-2xs">
          <div className="text-[11px] font-mono uppercase tracking-widest text-black/45">
            404 · Nexus Insights
          </div>
          <h1
            className="text-2xl sm:text-3xl font-light tracking-tight text-nx-ink"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Article not found
          </h1>
          <p className="text-sm text-black/65 leading-relaxed">
            This article may have been moved or is not currently published. Browse the latest
            editions of Nexus Research Notes and Nexus Business Insights instead.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium uppercase tracking-wider hover:bg-nx-accent-hover transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Insights</span>
            </Link>
            <Link
              href="/insights/research-notes"
              className="px-4 py-2.5 rounded-xl border border-black/12 text-xs font-medium text-nx-ink hover:bg-nx-alt transition-colors"
            >
              Research Notes
            </Link>
            <Link
              href="/insights/business-insights"
              className="px-4 py-2.5 rounded-xl border border-black/12 text-xs font-medium text-nx-ink hover:bg-nx-alt transition-colors"
            >
              Business Insights
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
