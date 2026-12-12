"use client"

import React, { useState } from "react"
import Link from "next/link"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { ConsultationForm } from "@/components/consultation-form"
import { BentoCard, Tag, FaqAccordionItem, BackToTop } from "@/components/shared-ui"
import { NexusCloudEmblem, NexusEdgeEmblem, NexusEnterpriseEmblem } from "@/components/nexus-visuals/nexus-package-emblems"
import {
  PricingTierArchitectureVisual,
  PlanComparisonVisual,
  OnboardingJourney,
  UsageMeterVisual,
  UpgradePathVisual,
  AddOnsVisual,
} from "@/components/pricing-visuals"
import { NexusBusinessImpactPreview } from "@/components/nexus-visuals/nexus-business-impact-preview"
import { useMarket } from "@/components/market-provider"
import { MarketSelector } from "@/components/market-selector"
import {
  PACKAGES,
  PILOT_TERMS,
  ALL_FAQS,
} from "@/lib/site-data"

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly")
  const { countryCode, regionalPricing } = useMarket()
  const isUS = countryCode === "US"

  const pricingFaqs = ALL_FAQS.filter((f) => f.category === "Plans & Billing")

  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      <MobileNav />

      {/* ── 1. PRICING HERO ─────────────────────────────────────────────────── */}
      <section className="pt-36 pb-16 px-6 md:px-12 lg:px-20 border-b border-black/[0.06] bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-4 flex flex-col items-center">
          <PixelIcon type="pricing" size={40} />
          <Tag>PRICING &amp; PLANS</Tag>
          <RevealText className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-nx-ink leading-[1.08]">
            {"Simple plans for the way\nyour business works."}
          </RevealText>
          <p className="text-sm sm:text-base text-black/65 max-w-2xl mx-auto leading-relaxed font-light">
            Start with <strong>Nexus Cloud</strong> for one business-owner account ($0 mandatory setup), step up to <strong>Nexus Edge</strong> for dedicated hosted capacity and planned multi-user team access, or tailor <strong>Nexus Enterprise</strong> around multi-location permissions and custom scope.
          </p>
          <div className="pt-2">
            <MarketSelector showRegionSelect={false} />
          </div>
          <p className="text-xs text-black/45 font-mono pt-1 max-w-xl mx-auto">
            {regionalPricing.disclosure}
          </p>
        </div>
        <div className="max-w-5xl mx-auto mt-12">
          <PricingTierArchitectureVisual />
        </div>
      </section>

      {/* ── 2. THREE COMPACT PACKAGE CARDS ──────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-nx-alt">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center rounded-full border border-black/10 p-1 gap-1 bg-white shadow-xs">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-5 py-2 rounded-full text-xs tracking-wider transition-all duration-200 cursor-pointer ${
                  billingCycle === "monthly" ? "bg-nx-accent text-nx-accent-text font-medium shadow-xs" : "text-black/60 hover:text-black"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`px-5 py-2 rounded-full text-xs tracking-wider transition-all duration-200 cursor-pointer ${
                  billingCycle === "annual" ? "bg-nx-accent text-nx-accent-text font-medium shadow-xs" : "text-black/60 hover:text-black"
                }`}
              >
                Annual
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cloud */}
            <BentoCard className="p-8 flex flex-col justify-between" delay={0}>
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="font-pixel text-xs tracking-widest text-black/50">NEXUS CLOUD</div>
                  <NexusCloudEmblem className="w-12 h-12" />
                </div>
                <div className="flex items-baseline gap-1">
                  {isUS && billingCycle === "annual" ? (
                    <span className="text-2xl font-medium text-nx-ink">
                      Request annual quote
                    </span>
                  ) : (
                    <>
                      <span className="text-4xl font-light">
                        {isUS
                          ? regionalPricing.cloud.priceDisplay
                          : `CAD $${billingCycle === "annual" ? PACKAGES.cloud.annualMonthlyCad : PACKAGES.cloud.monthlyCad}`}
                      </span>
                      <span className="text-black/40 text-sm">/month</span>
                    </>
                  )}
                </div>
                <span className="mt-2 inline-block text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                  No setup fee
                </span>
                <p className="mt-4 text-sm text-black/70">{PACKAGES.cloud.tagline}</p>
                <ul className="space-y-2.5 mt-5 mb-6">
                  {PACKAGES.cloud.compactBullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-black/70">
                      <span className="text-emerald-600">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#contact" className="block w-full py-3.5 bg-nx-accent text-nx-accent-text text-xs font-medium rounded-xl hover:bg-nx-accent-hover transition-colors tracking-widest text-center uppercase shadow-sm">
                {PACKAGES.cloud.ctaText}
              </a>
            </BentoCard>

            {/* Edge */}
            <BentoCard className="p-8 flex flex-col justify-between border-black/20 bg-nx-alt" delay={80}>
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <span className="font-pixel text-xs tracking-widest text-black/50 block">NEXUS EDGE</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] tracking-widest bg-emerald-700 text-white font-mono mt-1 inline-block">
                      DEDICATED CAPACITY
                    </span>
                  </div>
                  <NexusEdgeEmblem className="w-12 h-12" />
                </div>
                <div className="flex items-baseline gap-1">
                  {isUS && billingCycle === "annual" ? (
                    <span className="text-2xl font-medium text-nx-ink">
                      Request annual quote
                    </span>
                  ) : (
                    <>
                      <span className="text-4xl font-light">
                        {regionalPricing.edge.priceDisplay}
                      </span>
                      <span className="text-black/50 text-sm">/month</span>
                    </>
                  )}
                </div>
                <span className="mt-2 inline-block text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white border border-black/10 text-black/70">
                  {isUS
                    ? `US$1,199 one-time setup · annual by quote`
                    : `CAD $1,499 one-time setup${billingCycle === "annual" ? " · annual by quote" : ""}`}
                </span>
                <p className="mt-4 text-sm text-black/70">{PACKAGES.edge.tagline}</p>
                <ul className="space-y-2.5 mt-5 mb-6">
                  {PACKAGES.edge.compactBullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-black/75">
                      <span className="text-emerald-600">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-2">
                <a href="#contact" className="block w-full py-3.5 bg-nx-accent text-nx-accent-text text-xs font-medium rounded-xl hover:bg-nx-accent-hover transition-colors tracking-widest text-center uppercase shadow-sm">
                  {PACKAGES.edge.ctaText}
                </a>
                <Link href="/nexus-edge" className="block text-[11px] text-black/60 hover:text-black text-center transition-colors">
                  Learn more about Nexus Edge →
                </Link>
              </div>
            </BentoCard>

            {/* Enterprise */}
            <BentoCard className="p-8 flex flex-col justify-between" delay={160}>
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="font-pixel text-xs tracking-widest text-black/50">NEXUS ENTERPRISE</div>
                  <NexusEnterpriseEmblem className="w-12 h-12" />
                </div>
                <div className={regionalPricing.enterprise.isApproved ? "text-4xl font-light" : "text-2xl font-medium text-nx-ink"}>
                  {regionalPricing.enterprise.priceDisplay}
                </div>
                <span className="mt-2 inline-block text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white border border-black/10 text-black/70">
                  {regionalPricing.enterprise.setupLabel}
                </span>
                <p className="mt-4 text-sm text-black/70">{PACKAGES.custom.tagline}</p>
                <ul className="space-y-2.5 mt-5 mb-6">
                  {PACKAGES.custom.compactBullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-black/70">
                      <span className="text-black/50">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#contact" className="block w-full py-3.5 border border-black/20 text-black/80 text-xs font-medium rounded-xl hover:border-black/40 hover:text-black hover:bg-black/[0.03] transition-all tracking-widest text-center uppercase">
                {PACKAGES.custom.ctaText}
              </a>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* ── 3. VISUAL COMPARISON ────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] bg-white">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center flex flex-col items-center">
            <PixelIcon type="platform" size={40} />
            <div className="mt-4"><Tag>COMPARE</Tag></div>
            <h2 className="text-3xl sm:text-4xl font-light text-nx-ink mt-3 tracking-tight">At a glance.</h2>
          </div>
          <PlanComparisonVisual />
        </div>
      </section>

      {/* ── 4. ONBOARDING JOURNEY ───────────────────────────────────────────── */}
      <section id="pilot" className="py-20 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] bg-nx-alt">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center flex flex-col items-center">
            <PixelIcon type="workflow" size={40} />
            <div className="mt-4"><Tag>GUIDED ONBOARDING</Tag></div>
            <h2 className="text-3xl sm:text-4xl font-light text-nx-ink mt-3 tracking-tight">{PILOT_TERMS.headline}</h2>
          </div>
          <OnboardingJourney />
          <div className="text-center">
            <a href="#contact" className="inline-block px-6 py-3.5 bg-nx-accent text-nx-accent-text text-xs font-medium rounded-xl hover:bg-nx-accent-hover transition-colors tracking-widest uppercase shadow-sm">
              Start with Nexus Cloud
            </a>
          </div>
        </div>
      </section>

      {/* ── 5. AI USAGE ─────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] bg-white">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center flex flex-col items-center">
            <PixelIcon type="agents" size={40} />
            <div className="mt-4"><Tag>AI USAGE CONTROLS</Tag></div>
            <h2 className="text-3xl sm:text-4xl font-light text-nx-ink mt-3 tracking-tight">Credits included. Never a surprise bill.</h2>
          </div>
          <UsageMeterVisual />
        </div>
      </section>

      {/* ── 6. UPGRADE PATH ─────────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] bg-nx-alt">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center">
            <Tag>GROW WITH NEXUS</Tag>
            <h2 className="text-3xl sm:text-4xl font-light text-nx-ink mt-3 tracking-tight">Your business changes. Nexus grows with it.</h2>
          </div>
          <UpgradePathVisual />
        </div>
      </section>

      {/* ── 7. ADD-ONS ──────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] bg-white">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center flex flex-col items-center">
            <PixelIcon type="integrations" size={40} />
            <div className="mt-4"><Tag>ADD-ONS</Tag></div>
            <h2 className="text-3xl sm:text-4xl font-light text-nx-ink mt-3 tracking-tight">Add more when you&apos;re ready.</h2>
          </div>
          <AddOnsVisual />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-nx-alt border border-black/7 p-5">
            <p className="text-[11px] text-black/55">
              Planned lease &amp; purchase options paired with Nexus Edge or Enterprise · Applications open for Closed Beta.
            </p>
            <Link href="/nexus-sense" className="shrink-0 px-4 py-2.5 bg-nx-accent text-nx-accent-text text-xs font-medium rounded-xl hover:bg-nx-accent-hover transition-colors uppercase tracking-wider">
              Explore Physical AI
            </Link>
          </div>
        </div>
      </section>

      {/* ── 11. CONSOLIDATED BUSINESS IMPACT CALCULATOR ─────────────────────── */}
      <NexusBusinessImpactPreview id="calculator" />

      {/* ── 12. PRICING FAQ ─────────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] bg-white">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center">
            <Tag>PRICING FAQ</Tag>
            <h2 className="text-3xl sm:text-4xl font-light text-nx-ink mt-3 tracking-tight">
              Package &amp; billing questions.
            </h2>
          </div>

          <div className="divide-y divide-black/[0.06] bg-nx-alt rounded-2xl border border-black/[0.07] px-6 sm:px-8 py-2">
            {pricingFaqs.map((faq) => (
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
              className="text-xs text-black/60 hover:text-black underline underline-offset-2 transition-colors"
            >
              View all frequently asked questions across all categories →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 13. CONSULTATION CTA ────────────────────────────────────────────── */}
      <ConsultationForm />

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
