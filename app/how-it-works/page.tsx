import React from "react"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { ConsultationForm } from "@/components/consultation-form"
import { BackToTop, Tag } from "@/components/shared-ui"
import { PixelIcon } from "@/components/pixel-icon"
import {
  NexusWorkflowInfographic,
  NexusMultiLocationInfographic,
} from "@/components/nexus-visuals/nexus-workflow-infographic"
import { NexusMessageToOutcome } from "@/components/nexus-visuals/nexus-message-to-outcome"
import { NexusTaskProgress } from "@/components/nexus-visuals/nexus-task-progress"

export const metadata: Metadata = {
  title: "How Nexus Works | Nexus by Westside Union",
  description:
    "See how Nexus goes from a single message to structured tasks, 1-tap owner approvals, and multi-location daily summaries—set up and managed by Westside Union.",
}

export default function HowItWorksPage() {
  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      <MobileNav />

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section className="pt-36 pb-16 px-6 md:px-12 lg:px-20 border-b border-black/6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-4 flex flex-col items-center">
          <div className="mb-1">
            <Link
              href="/#workflow"
              className="inline-flex items-center gap-2 text-xs text-black/55 hover:text-black transition-colors font-mono uppercase tracking-wider"
            >
              ← Back to Overview
            </Link>
          </div>
          <PixelIcon type="workflow" size={40} />
          <Tag>HOW NEXUS WORKS</Tag>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-nx-ink leading-[1.08] text-balance"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            From one message to daily business outcomes.
          </h1>
          <p className="text-sm sm:text-base text-black/65 max-w-2xl mx-auto leading-relaxed font-light">
            Westside Union handles the setup, connections, and approval rules behind the scenes.
            Explore the full workflow—from onboarding and message routing to 1-tap approvals and
            multi-location rollups.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium uppercase tracking-widest hover:bg-nx-accent-hover transition-colors shadow-sm"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/connections"
              className="px-6 py-3.5 rounded-xl border border-black/20 text-black/80 text-xs font-medium uppercase tracking-widest hover:border-black/40 hover:text-black hover:bg-black/3 transition-all"
            >
              Check Supported Tools
            </Link>
          </div>
        </div>
      </section>

      {/* ── FULL WORKFLOW WALKTHROUGH ───────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="space-y-2 max-w-2xl">
            <Tag>01 · ONBOARDING</Tag>
            <h2 className="text-2xl sm:text-3xl font-light text-nx-ink tracking-tight">
              Up and running in three simple steps.
            </h2>
          </div>

          <NexusWorkflowInfographic />

          <div className="pt-4 space-y-2 max-w-2xl">
            <Tag>02 · INTERACTIVE MESSAGE FLOW</Tag>
            <h2 className="text-2xl sm:text-3xl font-light text-nx-ink tracking-tight">
              See how one message becomes organized work.
            </h2>
          </div>

          <NexusMessageToOutcome />

          <div className="pt-4 space-y-2 max-w-2xl">
            <Tag>03 · APPROVALS &amp; COMPLETION</Tag>
            <h2 className="text-2xl sm:text-3xl font-light text-nx-ink tracking-tight">
              Every important step stays under your review.
            </h2>
          </div>

          <NexusTaskProgress />

          <div className="pt-4 space-y-2 max-w-2xl">
            <Tag>04 · MULTI-LOCATION ROLLUPS</Tag>
            <h2 className="text-2xl sm:text-3xl font-light text-nx-ink tracking-tight">
              Scale across branches in one daily brief.
            </h2>
          </div>

          <NexusMultiLocationInfographic />
        </div>
      </section>

      {/* ── CONSULTATION FORM ───────────────────────────────────────────────── */}
      <ConsultationForm
        title="Ready to map out your first workflow?"
        subtitle="Tell us about your daily routine and tools. We'll walk you through a practical starting point."
      />

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
