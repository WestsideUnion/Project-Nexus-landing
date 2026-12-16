import type { Metadata, Viewport } from "next"
import { metadata as studioMetadata, viewport as studioViewport } from "next-sanity/studio"
import { isSanityConfigured } from "@/sanity/env"
import { StudioClient } from "./studio-client"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  ...studioMetadata,
  title: "Nexus Insights Studio | Private Editorial Workspace",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
}

export const viewport: Viewport = {
  ...studioViewport,
}

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="min-h-screen bg-nx-alt text-nx-ink flex items-center justify-center px-6 py-16">
        <div className="max-w-lg w-full rounded-2xl border border-black/10 bg-white p-8 shadow-sm space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-widest text-black/50">
            Private Editorial Workspace
          </div>
          <h1 className="text-2xl font-light tracking-tight text-nx-ink">
            Nexus Insights Studio is not configured yet
          </h1>
          <p className="text-sm text-black/65 leading-relaxed">
            Configure your Sanity CMS project environment variables in staging or local{" "}
            <code className="px-1.5 py-0.5 rounded bg-black/5 text-xs font-mono">.env.local</code>{" "}
            to activate the editorial workspace:
          </p>
          <ul className="text-xs font-mono text-black/75 bg-nx-alt rounded-xl p-4 space-y-1.5 border border-black/6">
            <li>NEXT_PUBLIC_SANITY_PROJECT_ID</li>
            <li>NEXT_PUBLIC_SANITY_DATASET</li>
            <li>SANITY_API_READ_TOKEN (server-only, Viewer role)</li>
            <li>SANITY_REVALIDATE_SECRET (server-only webhook secret)</li>
          </ul>
          <p className="text-xs text-black/55 leading-relaxed">
            Access is restricted to authorized Sanity project members. Never store write tokens in
            public frontend variables.
          </p>
        </div>
      </main>
    )
  }

  return <StudioClient />
}
