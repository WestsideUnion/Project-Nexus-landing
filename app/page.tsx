"use client"

import React, { useState } from "react"
import Link from "next/link"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { ConsultationForm } from "@/components/consultation-form"
import { BentoCard, Tag, FaqAccordionItem, BackToTop } from "@/components/shared-ui"
import { PACKAGES, HOMEPAGE_FAQS, INDUSTRIES_DATA, IndustryDetail } from "@/lib/site-data"

// Visual Components
import { NexusHeroVisual } from "@/components/nexus-visuals/nexus-hero-visual"
import { NexusBusinessImpactSummary } from "@/components/nexus-visuals/nexus-business-impact-summary"
import { NexusHowItHelps } from "@/components/nexus-visuals/nexus-how-it-helps"
import { NexusConnectionsAndSense } from "@/components/nexus-visuals/nexus-sense-panel"
import { NexusCloudEmblem, NexusEdgeEmblem, NexusEnterpriseEmblem } from "@/components/nexus-visuals/nexus-package-emblems"
import { ClientLogosSection } from "@/components/client-logos-section"
import { NexusEcosystemSection } from "@/components/nexus-visuals/nexus-ecosystem-section"
import { NexusTeamInfographic } from "@/components/nexus-visuals/nexus-team-infographic"
import { NexusTeamAccessSection } from "@/components/nexus-visuals/nexus-team-access-section"
import { NexusIntelligenceVisual } from "@/components/nexus-visuals/nexus-intelligence-visual"
import { NexusWorkflowInfographic } from "@/components/nexus-visuals/nexus-workflow-infographic"
import { IndustryQuickPreviewModal } from "@/components/industry-quick-preview"
import { useMarket } from "@/components/market-provider"
import { MarketSelector } from "@/components/market-selector"

export default function HomePage() {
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

      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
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
              className="text-3xl sm:text-4xl md:text-5xl font-light text-nx-ink leading-[1.1] tracking-tight mb-5"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Your business has enough to do. Let Nexus help.
            </h1>

            <p className="text-xs sm:text-sm text-black/75 leading-relaxed max-w-xl mb-6">
              Meet your AI business assistant and the specialists behind it. Nexus answers and places customer calls, drafts follow-ups, and keeps everyday information organized so you can focus on growing your business. Westside Union handles the setup and technology.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
              <div>
                <a
                  href="#contact"
                  className="inline-block px-7 py-3.5 bg-nx-accent text-nx-accent-text text-[11px] font-semibold rounded-xl hover:bg-nx-accent-hover transition-all tracking-widest uppercase text-center shadow-md active:scale-[0.99]"
                >
                  Book a Demo
                </a>
                <span className="block text-[11px] text-black/50 mt-1.5 tracking-wide">
                  Tell us how your business operates.
                </span>
              </div>
              <a
                href="#workflow"
                className="px-6 py-3.5 border border-black/20 text-black/80 text-[11px] font-medium rounded-xl hover:border-black/40 hover:text-black hover:bg-black/4 transition-all duration-200 tracking-widest uppercase self-start sm:self-auto"
              >
                Explore How It Works
              </a>
            </div>

            {/* Trust line */}
            <div className="pt-5 border-t border-black/8 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { label: "Less time chasing information" },
                  { label: "Works with the tools you already use" },
                  { label: "One assistant. A team of specialists behind it" },
                  { label: "Westside Union handles the technical work" },
                ].map((stat, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                    <div className="text-xs text-black/70 font-normal leading-snug">{stat.label}</div>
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

      {/* ── 2. PILOT PARTNERS & CLIENT DEPLOYMENTS ──────────────────────────── */}
      <ClientLogosSection />

      {/* ── 3. BUSINESS IMPACT SUMMARY ──────────────────────────────────────── */}
      <NexusBusinessImpactSummary />

      {/* ── 2. PROBLEMS & OUTCOMES (HOW NEXUS HELPS) ────────────────────────── */}
      <section id="how-it-helps" className="relative py-24 sm:py-28 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-white overflow-hidden">
        {/* Subtle dot-grid pattern */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, rgb(0,0,0) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>

        {/* Floating ambient particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {[
            { left: "20%", top: "30%", delay: "0s", duration: "4s" },
            { left: "35%", top: "50%", delay: "0.5s", duration: "4.5s" },
            { left: "50%", top: "70%", delay: "1s", duration: "5s" },
            { left: "65%", top: "30%", delay: "1.5s", duration: "5.5s" },
            { left: "80%", top: "50%", delay: "2s", duration: "6s" },
            { left: "95%", top: "70%", delay: "2.5s", duration: "6.5s" },
          ].map((p, idx) => (
            <div
              key={idx}
              className="absolute w-1 h-1 bg-slate-200 rounded-full animate-float"
              style={{ left: p.left, top: p.top, animationDelay: p.delay, animationDuration: p.duration }}
            />
          ))}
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
              Customers reach out at any hour, and a missed call or buried message can mean a lost opportunity. Nexus pulls your apps into one daily brief, answers and places voice calls, drafts follow-ups, and keeps every shift on track—while you stay in control.
            </p>
          </div>

          <NexusHowItHelps />
        </div>
      </section>

      {/* ── 2B. NEXUS ECOSYSTEM (PLATFORM, SENSE, BOT) ──────────────────────── */}
      <NexusEcosystemSection />

      {/* ── 3. WHAT NEXUS IS & AI SPECIALIST TEAM ───────────────────────────── */}
      <section id="ai-team" className="py-24 sm:py-28 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-white">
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
                You message a single Nexus assistant in WhatsApp, SMS, or Slack—while optional voice reception can handle customer calls separately. Behind the scenes, Nexus routes each request to specialist AI workflows configured around your tools, plan, and approval rules.
              </p>
              <p className="mt-2.5 text-xs text-black/55 leading-relaxed max-w-xl">
                These specialist AI workflows work behind the scenes on every plan. Separate human employee accounts with individual permissions are exclusive to Nexus Edge and Enterprise.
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

          {/* Interactive Specialist Console & Deliverable Ledger */}
          <NexusTeamInfographic />
        </div>
      </section>

      {/* ── 4. HOW IT WORKS (VISUAL 3-STEP INFOGRAPHIC + TASK PROGRESS + MULTI-LOCATION) ─ */}
      <section id="workflow" className="py-24 sm:py-28 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-nx-alt">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <PixelIcon type="workflow" size={36} />
                <Tag>HOW IT WORKS</Tag>
              </div>
              <RevealText className="mt-5 text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.06] text-nx-ink">
                {"Up and running in three simple steps."}
              </RevealText>
            </div>
            <p className="text-sm sm:text-base text-black/68 leading-relaxed max-w-sm lg:text-right">
              We handle all the setup and connections—you just message Nexus like a teammate.
            </p>
          </div>

          {/* 01-03 Onboarding Steps */}
          <NexusWorkflowInfographic />

          {/* Link to full interactive How It Works page */}
          <div className="p-6 rounded-2xl border border-black/7 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-nx-ink">
                Want to see a message move from intake to 1-tap approval—and across multiple locations?
              </h3>
              <p className="text-xs text-black/60">
                Walk through the interactive 4-stage flow, live task progress, and multi-site daily briefs.
              </p>
            </div>
            <Link
              href="/how-it-works"
              className="shrink-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-nx-accent text-nx-accent-text text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-nx-accent-hover transition-colors shadow-sm"
            >
              Explore More About How It Works →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 5. INDUSTRIES HUB ───────────────────────────────────────────────── */}
      <section id="industries" className="py-24 px-6 md:px-12 lg:px-20 border-t border-black/6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <PixelIcon type="platform" size={40} />
              <div className="mt-4"><Tag>INDUSTRIES</Tag></div>
              <RevealText className="mt-4 text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08]">
                {"Built for the way real businesses work."}
              </RevealText>
            </div>
            <p className="text-xs sm:text-sm text-black/60 leading-relaxed max-w-sm">
              Every industry has its own challenges, but the goal is familiar: less time on repetitive work, clearer information, and better service. Preview use cases or explore full industry guides.
            </p>
          </div>

          {/* Industry Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" onMouseMove={handleMouse}>
            {INDUSTRIES_DATA.map((item) => (
              <BentoCard key={item.slug} className="flex flex-col overflow-hidden bg-nx-alt" delay={item.delay ?? 0}>
                {/* Photo opens Quick Preview modal on click, with hover badge */}
                <button
                  type="button"
                  onClick={() => setPreviewIndustry(item)}
                  className="relative h-48 shrink-0 overflow-hidden bg-black/2 block w-full text-left cursor-pointer group/img focus:outline-none"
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
                      background: "linear-gradient(to bottom, transparent 40%, rgba(245,245,247,0.75) 82%, rgb(245,245,247) 100%)",
                    }}
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/90 backdrop-blur-xs text-nx-ink border border-black/10 opacity-90 group-hover/img:opacity-100 transition-opacity shadow-2xs">
                    Quick Preview
                  </span>
                </button>

                {/* Body */}
                <div className="relative z-10 p-6 pt-3 flex flex-col flex-1 justify-between">
                  <div>
                    <Link href={`/industries/${item.slug}`} className="hover:underline underline-offset-4">
                      <h3 className="text-lg font-medium text-nx-ink mb-2">{item.name}</h3>
                    </Link>
                    <p className="text-xs sm:text-sm font-normal text-black/85 leading-relaxed mb-3">
                      {item.cardHeadline}
                    </p>
                    <p className="text-xs text-black/60 leading-relaxed mb-6">
                      {item.cardOutcome}
                    </p>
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
                      Full Page →
                    </Link>
                  </div>
                </div>
              </BentoCard>
            ))}
          </div>

          {/* Secondary Founder Banner */}
          <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-nx-alt border border-black/7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xs">
            <div className="space-y-1.5 max-w-xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest uppercase bg-black/4 text-black/60 font-medium">
                Founder Launchpath
              </div>
              <h3 className="text-lg sm:text-xl font-medium text-nx-ink">
                Starting something new in Canada?
              </h3>
              <p className="text-xs sm:text-sm text-black/65 leading-relaxed font-light">
                Nexus helps Canadian founders organize business setup, launch tasks and early operations—then continues supporting the company as it grows.
              </p>
            </div>
            <Link
              href="/start-business-canada"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-medium tracking-wide bg-nx-accent text-nx-accent-text hover:bg-nx-accent-hover transition-colors shrink-0 cursor-pointer shadow-xs"
            >
              Explore Nexus for Founders →
            </Link>
          </div>
        </div>
      </section>

      {/* ── QUICK PREVIEW LIGHTBOX MODAL (WITH SCENARIO PHOTOS & FULL PAGE LINK) ─ */}
      <IndustryQuickPreviewModal
        industry={previewIndustry}
        onClose={() => setPreviewIndustry(null)}
      />

      {/* ── 6. WORKS WITH THE TOOLS YOU ALREADY USE & PHYSICAL AI ──────────── */}
      <section id="connections" className="py-24 px-6 md:px-12 lg:px-20 border-t border-black/6 bg-nx-alt">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14 flex flex-col items-center">
            <PixelIcon type="integrations" size={40} />
            <div className="mt-4"><Tag>TOOLS &amp; CONNECTED DEVICES</Tag></div>
            <RevealText className="mt-4 text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08]">
              {"Works with the tools you already use."}
            </RevealText>
            <p className="mt-4 text-xs sm:text-sm text-black/65 max-w-xl mx-auto leading-relaxed">
              You don&apos;t have to start over. Tell us which software your business uses, and we&apos;ll help identify practical ways Nexus can work with it — alongside our upcoming Nexus Sense physical-space devices.
            </p>
          </div>

          {/* Panel A (Business Systems) & Panel B (Nexus Sense) */}
          <NexusConnectionsAndSense />
        </div>
      </section>

      {/* ── 6B. TEAM ACCESS & PERMISSIONS (EDGE & ENTERPRISE) ──────────────── */}
      <NexusTeamAccessSection mode="teaser" />

      {/* ── 7. FIND THE RIGHT WAY TO WORK WITH NEXUS (PLANS) ────────────────── */}
      <section id="pricing" className="py-24 px-6 md:px-12 lg:px-20 border-t border-black/6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 flex flex-col items-center">
            <PixelIcon type="pricing" size={40} />
            <div className="mt-4"><Tag>PLANS &amp; PACKAGES</Tag></div>
            <RevealText className="mt-4 text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08]">
              {"Find the right way to work with Nexus."}
            </RevealText>
            <p className="mt-3 text-xs sm:text-sm text-black/60 max-w-xl leading-relaxed">
              Nexus Cloud is built for the business owner. Nexus Edge and Enterprise are designed to extend governed AI assistance to your authorized team—with dedicated capacity and custom scope as you grow.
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
                  <div className="font-pixel text-[11px] tracking-widest text-black/40">NEXUS CLOUD</div>
                  <NexusCloudEmblem className="w-10 h-10" />
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className={regionalPricing.cloud.isApproved ? "text-3xl font-light" : "text-xl font-medium text-nx-ink"}>
                    {regionalPricing.cloud.priceDisplay}
                  </span>
                  {regionalPricing.cloud.priceSubtext && (
                    <span className="text-black/40 text-sm">{regionalPricing.cloud.priceSubtext}</span>
                  )}
                </div>
                <p className="text-[11px] text-emerald-800 font-medium mb-3">
                  {regionalPricing.cloud.setupLabel}
                </p>

                <p className="text-xs text-black/85 font-medium mb-1 leading-relaxed">
                  {PACKAGES.cloud.tagline}
                </p>
                <p className="text-xs text-black/60 mb-4 leading-relaxed">
                  One primary business-owner account with managed AI workflows and approved connections. No employee logins—upgrade to Edge or Enterprise anytime.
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

              <div>
                <Link
                  href="/pricing"
                  className="block w-full py-3 bg-nx-accent text-nx-accent-text text-[11px] font-medium rounded-xl hover:bg-nx-accent-hover transition-colors tracking-widest text-center uppercase shadow-sm"
                >
                  Get Started →
                </Link>
              </div>
            </BentoCard>

            {/* 2. Edge Card */}
            <BentoCard className="p-7 flex flex-col justify-between border-black/20 bg-white shadow-xs" delay={80}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="font-pixel text-[11px] tracking-widest text-black/50 block">NEXUS EDGE</span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] tracking-widest bg-emerald-700 text-white font-mono mt-1 inline-block">
                      DEDICATED CAPACITY
                    </span>
                  </div>
                  <NexusEdgeEmblem className="w-10 h-10" />
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className={regionalPricing.edge.isApproved ? "text-3xl font-light" : "text-xl font-medium text-nx-ink"}>
                    {regionalPricing.edge.priceDisplay}
                  </span>
                  {regionalPricing.edge.priceSubtext && (
                    <span className="text-black/50 text-sm">{regionalPricing.edge.priceSubtext}</span>
                  )}
                </div>
                <p className="text-[11px] text-black/60 mb-3">{regionalPricing.edge.setupLabel}</p>

                <p className="text-xs text-black/85 font-medium mb-1 leading-relaxed">
                  {PACKAGES.edge.tagline}
                </p>
                <p className="text-xs text-black/60 mb-4 leading-relaxed">
                  Dedicated hosted capacity, deeper workflow setup, and planned multi-user employee access with owner-controlled roles and permissions.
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

              <div>
                <Link
                  href="/nexus-edge"
                  className="block w-full py-3 bg-nx-accent text-nx-accent-text text-[11px] font-medium rounded-xl hover:bg-nx-accent-hover transition-colors tracking-widest text-center uppercase shadow-sm"
                >
                  Talk to Us →
                </Link>
              </div>
            </BentoCard>

            {/* 3. Enterprise Card */}
            <BentoCard className="p-7 flex flex-col justify-between bg-nx-alt" delay={160}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="font-pixel text-[11px] tracking-widest text-black/40">NEXUS ENTERPRISE</div>
                  <NexusEnterpriseEmblem className="w-10 h-10" />
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className={regionalPricing.enterprise.isApproved ? "text-3xl font-light" : "text-xl font-medium text-nx-ink"}>
                    {regionalPricing.enterprise.priceDisplay}
                  </span>
                </div>
                <p className="text-[11px] text-black/50 mb-3">{regionalPricing.enterprise.setupLabel}</p>

                <p className="text-xs text-black/85 font-medium mb-1 leading-relaxed">
                  {PACKAGES.custom.tagline}
                </p>
                <p className="text-xs text-black/60 mb-4 leading-relaxed">
                  Includes Edge team-access features plus planned department and location-specific permissions, multi-site governance, and custom integrations.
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

              <div>
                <Link
                  href="/pricing"
                  className="block w-full py-3 border border-black/20 text-black/80 text-[11px] font-medium rounded-xl hover:border-black/40 hover:text-black hover:bg-black/3 transition-all tracking-widest text-center uppercase"
                >
                  Contact Sales →
                </Link>
              </div>
            </BentoCard>
          </div>

          {/* Pricing Footer */}
          <div className="mt-10 p-6 rounded-2xl border border-black/6 bg-nx-alt flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-2xs">
            <div>
              <h4 className="text-sm font-medium text-nx-ink">
                What&apos;s the difference? Compare monthly &amp; annual options, inclusions, and add-ons.
              </h4>
              <p className="text-xs text-black/55 mt-0.5">
                All plans and services are subject to confirmed scope, terms and applicable taxes.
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

      {/* ── 8. TRUST, SUPPORT & FAQ PREVIEW ─────────────────────────────────── */}
      <section id="trust-and-faq" className="py-24 px-6 md:px-12 lg:px-20 border-t border-black/6 bg-nx-alt">
        <div className="max-w-5xl mx-auto space-y-20">
          {/* Trust Principles */}
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 flex flex-col items-center">
              <PixelIcon type="platform" size={40} />
              <div className="mt-4"><Tag>TRUST &amp; SUPPORT</Tag></div>
              <h2
                className="mt-4 text-3xl sm:text-4xl font-light text-nx-ink tracking-tight leading-[1.1]"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                You run the business. We handle the technical work.
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-black/60 max-w-xl mx-auto leading-relaxed">
                Westside Union helps businesses set up and manage Nexus around the systems and workflows they actually use.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Guided setup in plain language",
                  desc: "No technical background is needed. We explain options clearly and configure Nexus around your priorities.",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-emerald-700">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  ),
                },
                {
                  title: "Important actions wait for your review",
                  desc: "Sensitive customer replies, quotes, and public posts can pause for your approval before anything is sent.",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-sky-700">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 14 14" />
                    </svg>
                  ),
                },
                {
                  title: "Clear data handling & permissions",
                  desc: "We explain how information is accessed, stored and exported during onboarding and in your service terms.",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-purple-700">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  ),
                },
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white border border-black/6 shadow-2xs space-y-3">
                  <div className="w-9 h-9 rounded-xl bg-nx-alt border border-black/6 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-medium text-nx-ink leading-snug">{item.title}</h3>
                  <p className="text-xs text-black/60 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Nexus Intelligence & Hybrid AI Visual */}
          <NexusIntelligenceVisual />

          {/* Business-Owner FAQ Preview */}
          <div id="faq" className="max-w-4xl mx-auto">
            <div className="text-center mb-8 flex flex-col items-center">
              <PixelIcon type="workflow" size={40} />
              <div className="mt-4"><Tag>QUESTIONS &amp; ANSWERS</Tag></div>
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

      {/* ── CONSULTATION FORM (Final CTA) ───────────────────────────────────── */}
      <ConsultationForm
        title="Ready to spend less time managing the busywork?"
        subtitle="Tell us how your business operates. We'll help identify where Nexus could make the most difference."
      />

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <SiteFooter />

      {/* ── BACK TO TOP ──────────────────────────────────────────────────────── */}
      <BackToTop />
    </div>
  )
}
