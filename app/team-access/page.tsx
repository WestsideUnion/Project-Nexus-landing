import React from "react"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { ConsultationForm } from "@/components/consultation-form"
import { BackToTop, Tag } from "@/components/shared-ui"
import { PixelIcon } from "@/components/pixel-icon"
import { NexusTeamAccessSection } from "@/components/nexus-visuals/nexus-team-access-section"

export const metadata: Metadata = {
  title: "Team Access & Permissions | Nexus by Westside Union",
  description:
    "Extend AI assistance beyond the business owner to authorized employees with Nexus Edge and Enterprise—governed by Data, Connector & Tool, and Action & Approval permissions.",
}

export default function TeamAccessPage() {
  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      <MobileNav />

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section className="pt-36 pb-16 px-6 md:px-12 lg:px-20 border-b border-black/6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-4 flex flex-col items-center">
          <div className="mb-1">
            <Link
              href="/#team-access"
              className="inline-flex items-center gap-2 text-xs text-black/55 hover:text-black transition-colors font-mono uppercase tracking-wider"
            >
              ← Back to Overview
            </Link>
          </div>
          <PixelIcon type="agents" size={40} />
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Tag>NEXUS EDGE &amp; ENTERPRISE</Tag>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-nx-accent-soft text-nx-accent border border-nx-accent/20 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-nx-accent" aria-hidden="true" />
              Planned Capability
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-nx-ink leading-[1.08] text-balance"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            One business. One AI ecosystem. Your entire team.
          </h1>
          <p className="text-sm sm:text-base text-black/65 max-w-2xl mx-auto leading-relaxed font-light">
            Nexus Cloud is built for one primary business-owner account. With{" "}
            <strong className="font-medium text-nx-ink">Nexus Edge and Enterprise</strong>, owners
            are planned to invite authorized employees with separate identities and three layers of
            Nexus-enforced permissions.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/nexus-edge"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium uppercase tracking-widest hover:bg-nx-accent-hover transition-colors shadow-sm"
            >
              <span>Explore Nexus Edge</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/pricing"
              className="px-6 py-3.5 rounded-xl border border-black/20 text-black/80 text-xs font-medium uppercase tracking-widest hover:border-black/40 hover:text-black hover:bg-black/3 transition-all"
            >
              Compare Plans
            </Link>
          </div>
        </div>
      </section>

      {/* ── FULL ARCHITECTURE & 3 PERMISSION LAYERS ─────────────────────────── */}
      <NexusTeamAccessSection showHeader={false} showCta={false} />

      {/* ── CONSULTATION FORM ───────────────────────────────────────────────── */}
      <ConsultationForm
        defaultPackage="Nexus Edge — From CAD $499/month (Dedicated managed capacity)"
        title="Plan team access for your business."
        subtitle="Tell us about your team roles, tools, and approval boundaries. We'll help you map out whether starting on Cloud or preparing for Edge is the right fit."
      />

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
