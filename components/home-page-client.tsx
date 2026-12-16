"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Headphones, Lock, Settings, ShieldCheck } from "lucide-react"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { ConsultationForm } from "@/components/consultation-form"
import { BentoCard, Tag, FaqAccordionItem, BackToTop } from "@/components/shared-ui"
import { PACKAGES, HOMEPAGE_FAQS, INDUSTRIES_DATA, IndustryDetail } from "@/lib/site-data"

// Visual Components
import { NexusHeroVisual } from "@/components/nexus-visuals/nexus-hero-visual"
import { ClientLogosSection } from "@/components/client-logos-section"
import { NexusHowItHelps } from "@/components/nexus-visuals/nexus-how-it-helps"
import { NexusValueImpactSection } from "@/components/nexus-visuals/nexus-value-sections"
import { NexusBusinessImpactSummary } from "@/components/nexus-visuals/nexus-business-impact-summary"
import { NexusTeamInfographic } from "@/components/nexus-visuals/nexus-team-infographic"
import { NexusWorkflowInfographic } from "@/components/nexus-visuals/nexus-workflow-infographic"
import {
  NexusCloudEmblem,
  NexusEdgeEmblem,
  NexusEnterpriseEmblem,
} from "@/components/nexus-visuals/nexus-package-emblems"
import { NexusIntelligenceVisual } from "@/components/nexus-visuals/nexus-intelligence-visual"
import { IndustryQuickPreviewModal } from "@/components/industry-quick-preview"
import { useMarket } from "@/components/market-provider"
import { MarketSelector } from "@/components/market-selector"
import { LatestInsightsSection } from "@/components/insights/latest-insights-section"
import type { InsightsArticleSummary } from "@/sanity/lib/types"

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Westside Union-managed onboarding",
    desc: "No technical background needed. We guide your setup in plain language and handle the technical configuration.",
  },
  {
    icon: Settings,
    title: "Business-specific configuration",
    desc: "Workflows, tone, hours, and supported tool connections are shaped around the software your business already uses.",
    link: { label: "Explore supported integrations →", href: "/connections" },
  },
  {
    icon: CheckCircle2,
    title: "Approval requirements for sensitive actions",
    desc: "Customer quotes, refunds, review replies, and public posts can pause for your 1-tap review before anything is sent.",
  },
  {
    icon: Lock,
    title: "Clear data handling & permissions",
    desc: "Owner-only access on Cloud; customizable employee roles and optional private on-site data libraries on Edge and Enterprise.",
    link: { label: "See Team Access & Permissions →", href: "/team-access" },
  },
  {
    icon: Headphones,
    title: "Ongoing technical support",
    desc: "Westside Union monitors your managed environment, applies updates, and supports your workflows as your business evolves.",
  },
] as const

export function HomePageClient({
  latestInsights = [],
}: {
  latestInsights?: InsightsArticleSummary[]
}) {
  const [previewIndustry, setPreviewIndustry] = useState<IndustryDetail | null>(null)
  const { regionalPricing } = useMarket()

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
  }

  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      {/* ── STICKY NAV ──────────────────────────────────────────────────────── */}
      <MobileNav />

      {/* ── 1. HERO — BUSINESS OUTCOMES ─────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-[90vh] md:min-h-screen flex flex-col justify-end overflow-hidden pt-36 sm:pt-40 pb-16 px-6 md:px-12 lg:px-20"
      >
        {/* Video background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/agentic-hero-9yW3wnTNMfn2U6lsVhTTZSJFEvAoSj.mp4"
          style={{ transform: "scale(1.05)", transition: "transform 2s cubic-bezier(0.16, 1, 0.3, 1)" }}
        />

        {/* Progressive blur + light gradient rising from bottom */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 pointer-events-none"
          style={{
            height: "75%",
            background:
              "linear-gradient(to top, #F5F5F7 0%, #F5F5F7 25%, rgba(245,245,247,0.85) 45%, rgba(245,245,247,0.4) 70%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 z-10 pointer-events-none"
          style={{
            height: "25%",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            maskImage: "linear-gradient(to top, black 0%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)",
          }}
        />

        {/* Status badge */}
        <div className="absolute top-28 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-black/8 shadow-xs whitespace-nowrap">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[10px] tracking-widest text-black/60 uppercase font-sans font-medium">
            Managed by Westside Union
          </span>
        </div>

        {/* Hero Grid: Content + Visual Flow */}
        <div className="relative z-30 max-w-6xl mx-auto w-full my-auto pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Hero text card (6 cols) */}
          <div className="lg:col-span-6 p-6 sm:p-10 rounded-2xl bg-nx-alt/90 backdrop-blur-md border border-black/7 shadow-xl">
            <span className="text-[11px] tracking-[0.2em] text-black/60 uppercase mb-4 block font-sans font-medium">
              MEET NEXUS
            </span>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-light text-nx-ink leading-[1.08] tracking-tight mb-5"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Save More. Earn More. Grow Smarter.
            </h1>

            <p className="text-xs sm:text-sm text-black/75 leading-relaxed max-w-xl mb-6">
              Nexus helps businesses reduce repetitive work, respond to customers faster, and keep
              daily operations moving—so owners can focus on growth instead of managing everything
              themselves.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 mb-6">
              <a
                href="#how-it-helps"
                className="inline-block px-6 py-3.5 bg-nx-accent text-nx-accent-text text-[11px] font-semibold rounded-xl hover:bg-nx-accent-hover transition-all tracking-widest uppercase text-center shadow-md active:scale-[0.99]"
              >
                Explore Business Solutions
              </a>
              <a
                href="#business-impact"
                className="px-5 py-3.5 border border-black/20 text-black/80 text-[11px] font-medium rounded-xl hover:border-black/40 hover:text-black hover:bg-black/4 transition-all duration-200 tracking-widest uppercase text-center"
              >
                See Your Potential Business Impact
              </a>
            </div>

            {/* Trust line */}
            <div className="pt-5 border-t border-black/8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  "Reduce repetitive admin & chasing info",
                  "Respond faster to customer inquiries",
                  "Works with the tools you already use",
                  "Westside Union handles setup & care",
                ].map((label, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                    <div className="text-xs text-black/70 font-normal leading-snug">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hero Product Visual (6 cols) */}
          <div className="lg:col-span-6 w-full">
            <NexusHeroVisual />
          </div>
        </div>
      </section>

      {/* ── PILOT PARTNERS & CLIENT DEPLOYMENTS ─────────────────────────────── */}
      <ClientLogosSection />

      {/* ── 2. EXISTING ILLUSTRATED HOW NEXUS HELPS SECTION ─────────────────── */}
      <section
        id="how-it-helps"
        className="relative py-24 sm:py-28 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-white overflow-hidden"
      >
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, rgb(0,0,0) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center justify-center gap-3 mb-5">
              <PixelIcon type="platform" size={36} />
              <Tag>HOW NEXUS HELPS</Tag>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-nx-ink text-balance mb-4 sm:mb-5">
              Less time chasing information.{" "}
              <span className="bg-gradient-to-r from-slate-600 to-slate-400 bg-clip-text text-transparent font-normal">
                More time running your business.
              </span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-black/68 leading-relaxed max-w-2xl mx-auto">
              Customers reach out at any hour, and a missed call or buried message can mean a lost
              opportunity. Nexus pulls your apps into one daily brief, answers and places voice
              calls, drafts follow-ups, and keeps every shift on track—while you stay in control.
            </p>
          </div>

          <NexusHowItHelps />
        </div>
      </section>

      {/* ── 3. NEW COMBINED BUSINESS IMPACT SECTION ─────────────────────────── */}
      <NexusValueImpactSection />

      {/* ── 4. INTERACTIVE BUSINESS IMPACT CALCULATOR ───────────────────────── */}
      <NexusBusinessImpactSummary />

      {/* ── 5. INDUSTRY SOLUTIONS ───────────────────────────────────────────── */}
      <section
        id="industries"
        className="py-24 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-nx-alt"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <PixelIcon type="platform" size={40} />
              <div className="mt-4">
                <Tag>INDUSTRIES &amp; USE CASES</Tag>
              </div>
              <RevealText className="mt-4 text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08]">
                {"Built for the way real businesses work."}
              </RevealText>
            </div>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed max-w-sm">
              See how Nexus addresses real operational challenges—from owner-focused assistance on
              Cloud to Industry Knowledge and planned team access on Edge and Enterprise.
            </p>
          </div>

          {/* Industry Cards Grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            onMouseMove={handleMouse}
          >
            {INDUSTRIES_DATA.map((item) => (
              <BentoCard
                key={item.slug}
                className="flex flex-col overflow-hidden bg-white"
                delay={item.delay ?? 0}
              >
                <button
                  type="button"
                  onClick={() => setPreviewIndustry(item)}
                  className="relative h-44 shrink-0 overflow-hidden bg-black/2 block w-full text-left cursor-pointer group/img focus:outline-none"
                  aria-label={`Quick preview ${item.name} use cases`}
                >
                  <img
                    src={item.coverImg}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to bottom, transparent 40%, rgba(255,255,255,0.75) 82%, rgb(255,255,255) 100%)",
                    }}
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/90 backdrop-blur-xs text-nx-ink border border-black/10 opacity-90 group-hover/img:opacity-100 transition-opacity shadow-2xs">
                    Quick Preview
                  </span>
                </button>

                <div className="relative z-10 p-6 pt-3 flex flex-col flex-1 justify-between">
                  <div className="space-y-3 mb-5">
                    <Link
                      href={`/industries/${item.slug}`}
                      className="hover:underline underline-offset-4 block"
                    >
                      <h3 className="text-lg font-medium text-nx-ink">{item.name}</h3>
                    </Link>
                    <p className="text-xs sm:text-sm font-normal text-black/82 leading-relaxed">
                      {item.cardHeadline}
                    </p>
                    <p className="text-xs text-black/60 leading-relaxed">{item.cardOutcome}</p>
                  </div>

                  <div className="pt-4 border-t border-black/6 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewIndustry(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] tracking-wider font-sans text-nx-accent-text bg-nx-accent hover:bg-nx-accent-hover transition-colors uppercase font-medium cursor-pointer shrink-0"
                    >
                      Quick Preview →
                    </button>
                    <Link
                      href={`/industries/${item.slug}`}
                      className="text-xs text-black/60 hover:text-black transition-colors underline underline-offset-2 font-medium shrink-0"
                    >
                      Full Guide →
                    </Link>
                  </div>
                </div>
              </BentoCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK PREVIEW LIGHTBOX MODAL ────────────────────────────────────── */}
      <IndustryQuickPreviewModal
        industry={previewIndustry}
        onClose={() => setPreviewIndustry(null)}
      />

      {/* ── 6. INTERACTIVE NEXUS SPACE CREW ─────────────────────────────────── */}
      <section
        id="ai-team"
        className="py-24 sm:py-28 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-white scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-2">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <PixelIcon type="agents" size={36} />
                <Tag>ONE NEXUS. A TEAM BEHIND IT.</Tag>
              </div>
              <RevealText className="mt-5 text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.06] text-nx-ink">
                {"One assistant to talk to. Specialist workflows behind it."}
              </RevealText>
              <p className="mt-4 text-sm sm:text-base text-black/68 leading-relaxed max-w-xl">
                You message a single Nexus assistant in WhatsApp, SMS, or Slack—while optional
                voice reception can handle customer calls separately. Behind the scenes, Nexus
                routes each request to specialist AI workflows configured around your tools, plan,
                and approval rules.
              </p>
              <p className="mt-2.5 text-xs text-black/55 leading-relaxed max-w-xl">
                These specialist AI workflows work behind the scenes on every plan. Separate human
                employee accounts with individual permissions are exclusive to Nexus Edge and
                Enterprise.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-auto">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-mono uppercase tracking-[0.14em] hover:bg-nx-accent-hover transition-colors"
              >
                Talk to Westside Union →
              </a>
            </div>
          </div>

          <NexusTeamInfographic />
        </div>
      </section>

      {/* ── 7. HOW NEXUS WORKS ──────────────────────────────────────────────── */}
      <section
        id="workflow"
        className="py-24 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-nx-alt"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <PixelIcon type="workflow" size={36} />
                <Tag>HOW NEXUS WORKS</Tag>
              </div>
              <RevealText className="mt-5 text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.06] text-nx-ink">
                {"Up and running in three simple steps."}
              </RevealText>
            </div>
            <p className="text-sm sm:text-base text-black/65 leading-relaxed max-w-sm lg:text-right">
              Westside Union handles the setup and connections—you stay focused on your business.
            </p>
          </div>

          <NexusWorkflowInfographic />

          {/* Explore More bar */}
          <div className="p-6 rounded-2xl border border-black/7 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-nx-ink">
                Want to see interactive workflows, 1-tap approvals, and supported business apps?
              </h3>
              <p className="text-xs text-black/60">
                Walk through live examples or search our directory of business integrations.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-nx-accent text-nx-accent-text text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-nx-accent-hover transition-colors shadow-sm"
              >
                Explore How It Works →
              </Link>
              <Link
                href="/connections"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-nx-alt border border-black/15 text-nx-ink text-[11px] font-medium uppercase tracking-wider hover:border-black/35 transition-colors"
              >
                Check My Tools
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. PRODUCT PLANS — CLOUD, EDGE, ENTERPRISE ──────────────────────── */}
      <section
        id="pricing"
        className="py-24 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-white"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 flex flex-col items-center">
            <PixelIcon type="pricing" size={40} />
            <div className="mt-4">
              <Tag>PLANS &amp; PACKAGES</Tag>
            </div>
            <RevealText className="mt-4 text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08]">
              {"Find the right way to work with Nexus."}
            </RevealText>
            <p className="mt-3 text-xs sm:text-sm text-black/60 max-w-xl leading-relaxed">
              Choose the plan built for your stage—from solo owner support on Cloud to dedicated
              capacity, available industry knowledge, and planned team collaboration on Edge and
              Enterprise.
            </p>
            <div className="mt-4">
              <MarketSelector showRegionSelect={false} />
            </div>
            <p className="mt-2.5 text-[11px] text-black/45 font-mono max-w-xl">
              {regionalPricing.disclosure}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" onMouseMove={handleMouse}>
            {/* 1. Cloud Card */}
            <BentoCard className="p-7 flex flex-col justify-between bg-nx-alt" delay={0}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="font-pixel text-[11px] tracking-widest text-black/40">
                    NEXUS CLOUD
                  </div>
                  <NexusCloudEmblem className="w-10 h-10" />
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span
                    className={
                      regionalPricing.cloud.isApproved
                        ? "text-3xl font-light"
                        : "text-xl font-medium text-nx-ink"
                    }
                  >
                    {regionalPricing.cloud.priceDisplay}
                  </span>
                  {regionalPricing.cloud.priceSubtext && (
                    <span className="text-black/40 text-sm">
                      {regionalPricing.cloud.priceSubtext}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-emerald-800 font-medium mb-3">
                  {regionalPricing.cloud.setupLabel}
                </p>

                <p className="text-xs text-black/85 font-medium mb-1 leading-relaxed">
                  Independent business owners seeking managed AI assistance.
                </p>
                <p className="text-xs text-black/60 mb-4 leading-relaxed">
                  One primary business-owner account with everyday workflows and approved
                  connections. No employee logins—upgrade to Edge or Enterprise anytime.
                </p>

                <ul className="space-y-2 mb-6 pt-3 border-t border-black/5">
                  {PACKAGES.cloud.compactBullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-black/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/pricing"
                className="block w-full py-3 bg-nx-accent text-nx-accent-text text-[11px] font-medium rounded-xl hover:bg-nx-accent-hover transition-colors tracking-widest text-center uppercase shadow-sm"
              >
                Get Started →
              </Link>
            </BentoCard>

            {/* 2. Edge Card */}
            <BentoCard
              className="p-7 flex flex-col justify-between border-nx-accent/30 bg-white shadow-xs"
              delay={80}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="font-pixel text-[11px] tracking-widest text-black/50 block">
                      NEXUS EDGE
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] tracking-widest bg-emerald-700 text-white font-mono mt-1 inline-block">
                      DEDICATED CAPACITY
                    </span>
                  </div>
                  <NexusEdgeEmblem className="w-10 h-10" />
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span
                    className={
                      regionalPricing.edge.isApproved
                        ? "text-3xl font-light"
                        : "text-xl font-medium text-nx-ink"
                    }
                  >
                    {regionalPricing.edge.priceDisplay}
                  </span>
                  {regionalPricing.edge.priceSubtext && (
                    <span className="text-black/50 text-sm">
                      {regionalPricing.edge.priceSubtext}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-black/60 mb-3">{regionalPricing.edge.setupLabel}</p>

                <p className="text-xs text-black/85 font-medium mb-1 leading-relaxed">
                  Businesses needing dedicated capacity, industry knowledge &amp; team growth.
                </p>
                <p className="text-xs text-black/60 mb-4 leading-relaxed">
                  Hosted and managed by Westside Union (no mandatory on-site hardware) with
                  available Nexus Industry Knowledge, planned employee collaboration, and optional
                  private data configurations.
                </p>

                <ul className="space-y-2 mb-6 pt-3 border-t border-black/5">
                  {PACKAGES.edge.compactBullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-black/75">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/nexus-edge"
                className="block w-full py-3 bg-nx-accent text-nx-accent-text text-[11px] font-medium rounded-xl hover:bg-nx-accent-hover transition-colors tracking-widest text-center uppercase shadow-sm"
              >
                Explore Nexus Edge →
              </Link>
            </BentoCard>

            {/* 3. Enterprise Card */}
            <BentoCard className="p-7 flex flex-col justify-between bg-nx-alt" delay={160}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="font-pixel text-[11px] tracking-widest text-black/40">
                    NEXUS ENTERPRISE
                  </div>
                  <NexusEnterpriseEmblem className="w-10 h-10" />
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span
                    className={
                      regionalPricing.enterprise.isApproved
                        ? "text-3xl font-light"
                        : "text-xl font-medium text-nx-ink"
                    }
                  >
                    {regionalPricing.enterprise.priceDisplay}
                  </span>
                </div>
                <p className="text-[11px] text-black/50 mb-3">
                  {regionalPricing.enterprise.setupLabel}
                </p>

                <p className="text-xs text-black/85 font-medium mb-1 leading-relaxed">
                  Organizations needing advanced controls, complex workflows &amp; multiple sites.
                </p>
                <p className="text-xs text-black/60 mb-4 leading-relaxed">
                  Multi-location governance, available industry knowledge, custom integrations, and
                  private data deployments shaped around your agreement.
                </p>

                <ul className="space-y-2 mb-6 pt-3 border-t border-black/5">
                  {PACKAGES.custom.compactBullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-black/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-black/40 mt-1.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/pricing"
                className="block w-full py-3 border border-black/20 text-black/80 text-[11px] font-medium rounded-xl hover:border-black/40 hover:text-black hover:bg-black/3 transition-all tracking-widest text-center uppercase"
              >
                Contact Sales →
              </Link>
            </BentoCard>
          </div>

          {/* Pricing Footer */}
          <div className="mt-10 p-6 rounded-2xl border border-black/7 bg-nx-alt flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-2xs">
            <div>
              <h4 className="text-sm font-medium text-nx-ink">
                Compare monthly &amp; annual options, inclusions, and add-ons side by side.
              </h4>
              <p className="text-xs text-black/55 mt-0.5">
                All plans and services are subject to confirmed scope, terms, and applicable taxes.
              </p>
            </div>
            <Link
              href="/pricing"
              className="shrink-0 px-5 py-2.5 bg-nx-accent text-nx-accent-text text-xs font-medium rounded-xl hover:bg-nx-accent-hover transition-colors tracking-widest uppercase shadow-sm"
            >
              Compare Plans →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 9. TRUST & SUPPORT + 10. NEXUS INTELLIGENCE + 11. FAQ ───────────── */}
      <section
        id="trust-and-faq"
        className="py-24 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-nx-alt"
      >
        <div className="max-w-5xl mx-auto space-y-20">
          {/* 9. Trust & Support */}
          <div>
            <div className="text-center mb-10 flex flex-col items-center">
              <PixelIcon type="platform" size={40} />
              <div className="mt-4">
                <Tag>TRUST, PERMISSIONS &amp; SUPPORT</Tag>
              </div>
              <h2
                className="mt-4 text-3xl sm:text-4xl font-light text-nx-ink tracking-tight leading-[1.1]"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                You run the business. We handle the technical work.
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-black/62 max-w-xl mx-auto leading-relaxed">
                Westside Union configures, governs, and supports Nexus around your business so you
                stay in control without managing AI infrastructure yourself.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {TRUST_PILLARS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="p-6 rounded-2xl bg-white border border-black/6 shadow-2xs flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-3">
                      <div className="w-9 h-9 rounded-xl bg-nx-alt border border-black/8 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-medium text-nx-ink leading-snug">{item.title}</h3>
                      <p className="text-xs text-black/62 leading-relaxed">{item.desc}</p>
                    </div>
                    {"link" in item && item.link && (
                      <Link
                        href={item.link.href}
                        className="text-xs font-medium text-nx-accent hover:underline underline-offset-4 pt-1"
                      >
                        {item.link.label}
                      </Link>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* 10. Compact Nexus Intelligence Teaser */}
          <NexusIntelligenceVisual />

          {/* 11a. Common Questions / FAQ */}
          <div id="faq" className="max-w-4xl mx-auto">
            <div className="text-center mb-8 flex flex-col items-center">
              <PixelIcon type="workflow" size={40} />
              <div className="mt-4">
                <Tag>COMMON QUESTIONS</Tag>
              </div>
              <h3 className="mt-3 text-2xl sm:text-3xl font-light text-nx-ink tracking-tight">
                Frequently asked questions.
              </h3>
            </div>

            <div className="space-y-0 divide-y divide-black/6 bg-white rounded-2xl border border-black/7 px-6 sm:px-8 py-2 shadow-xs mb-6">
              {HOMEPAGE_FAQS.map((faq) => (
                <FaqAccordionItem
                  key={faq.id}
                  question={faq.question}
                  answer={faq.answer}
                  link={faq.link}
                />
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-xs text-black/70 hover:text-black underline underline-offset-2 transition-colors font-medium"
              >
                View all FAQs →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 11a-bis. LATEST INSIGHTS ────────────────────────────────────────── */}
      <LatestInsightsSection articles={latestInsights} />

      {/* ── 11b. FOR FOUNDERS ENTRY (ABOVE FINAL CTA) ───────────────────────── */}
      <section
        id="for-founders"
        className="py-14 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-white"
      >
        <div className="max-w-5xl mx-auto rounded-3xl bg-nx-alt border border-nx-accent/25 p-7 sm:p-10 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-nx-accent-soft text-nx-accent font-semibold">
              Westside Union Corp. · Canadian Startup Service
            </span>
            <h2
              className="text-2xl sm:text-3xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Starting a business from scratch?
            </h2>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
              Westside Union can help you get your Canadian corporation and business banking setup
              underway—so you can focus on launching your business.
            </p>
          </div>
          <Link
            href="/start-business-canada"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-semibold uppercase tracking-[0.14em] hover:bg-nx-accent-hover transition-colors shadow-sm"
          >
            <span>For Founders</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── 11c. FINAL CONVERSION CTA ───────────────────────────────────────── */}
      <ConsultationForm
        title="Ready to save time and grow smarter?"
        subtitle="Tell us how your business operates. We'll help identify where Nexus can make the biggest practical difference."
      />

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <SiteFooter />

      {/* ── BACK TO TOP ──────────────────────────────────────────────────────── */}
      <BackToTop />
    </div>
  )
}
