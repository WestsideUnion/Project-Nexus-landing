"use client"

import React from "react"
import Link from "next/link"
import { CheckCircle2, Clock, DollarSign, ArrowRight } from "lucide-react"
import { Tag } from "@/components/shared-ui"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"
import { useMarket } from "@/components/market-provider"
import { MarketSelector } from "@/components/market-selector"
import {
  DEMO_INDUSTRY_SCENARIOS,
  DemoIndustryId,
  calculateBusinessImpact,
  formatCurrencyWhole,
} from "@/lib/business-impact"

export function NexusBusinessImpactSummary() {
  const { countryCode, regionCode, industryId, setIndustryId, regionalPricing } = useMarket()

  const activeScenario =
    DEMO_INDUSTRY_SCENARIOS.find((s) => s.industryId === industryId) ??
    DEMO_INDUSTRY_SCENARIOS[0]

  const calculated = calculateBusinessImpact(activeScenario, {
    countryCode,
    regionCode,
  })

  return (
    <section
      id="business-impact"
      className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-white"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header + Selectors */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <PixelIcon type="platform" size={32} />
              <Tag>BUSINESS IMPACT</Tag>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-nx-alt border border-black/8 text-[10px] font-mono uppercase tracking-wider text-black/65">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Based on Client-Reported Data
              </span>
            </div>
            <RevealText className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-nx-ink">
              More Time for the Work That Matters.
            </RevealText>
            <p className="text-sm sm:text-base text-black/68 leading-relaxed">
              Discover how Nexus could help your team handle repetitive tasks, recover valuable time, and focus on serving customers.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2.5 self-start lg:self-auto">
            <MarketSelector showRegionSelect={false} />

            <div
              role="tablist"
              aria-label="Select business industry scenario"
              className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1.5 rounded-2xl bg-nx-alt border border-black/8 shadow-2xs"
            >
              {DEMO_INDUSTRY_SCENARIOS.map((scenario) => {
                const id = scenario.industryId as DemoIndustryId
                const isSelected = id === activeScenario.industryId
                return (
                  <button
                    key={scenario.tenantId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setIndustryId(id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-medium transition-all motion-reduce:transition-none cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? "bg-nx-ink text-white shadow-xs"
                        : "text-black/60 hover:text-nx-ink hover:bg-white"
                    }`}
                  >
                    {scenario.industryLabel}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* 3 Primary KPI Cards + Transparent Cost / Revenue Separation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 1. Estimated Time Saved */}
          <div className="p-6 rounded-2xl bg-nx-alt border border-black/7 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-black/55 font-medium">
                Estimated Time Saved
              </span>
              <div className="w-8 h-8 rounded-xl bg-white border border-black/6 flex items-center justify-center">
                <Clock className="w-4 h-4 text-sky-600" aria-hidden="true" />
              </div>
            </div>
            <div>
              <div className="text-4xl font-light text-nx-ink tracking-tight tabular-nums">
                {calculated.totalRecoveredHours.toFixed(1)} hrs
                <span className="text-sm text-black/45 font-normal">/mo</span>
              </div>
              <p className="text-xs text-black/60 leading-relaxed mt-2">
                Across ~{calculated.totalCompletedTasks.toLocaleString(calculated.locale)} monthly
                assisted workflows, after accounting for remaining staff review time.
              </p>
            </div>
          </div>

          {/* 2. Estimated Capacity Value Freed */}
          <div className="p-6 rounded-2xl bg-emerald-50/55 border border-emerald-200/75 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-900/80 font-medium">
                Estimated Capacity Value Freed
              </span>
              <div className="w-8 h-8 rounded-xl bg-white border border-emerald-200 flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              </div>
            </div>
            <div>
              <div className="text-4xl font-light text-emerald-950 tracking-tight tabular-nums">
                {formatCurrencyWhole(
                  calculated.financials.estimatedRecoveredLaborCapacityValue,
                  calculated.currency,
                  calculated.locale
                )}
                <span className="text-sm text-emerald-900/60 font-normal">/mo</span>
              </div>
              <p className="text-xs text-emerald-900/75 leading-relaxed mt-2">
                Modeled employer-cost value of owner/staff capacity freed—separate from direct
                operating expenses or potential new revenue.
              </p>
            </div>
          </div>

          {/* 3. Transparent Nexus Subscription Baseline */}
          <div className="p-6 rounded-2xl bg-nx-alt border border-black/7 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-black/55 font-medium">
                Nexus Subscription Baseline
              </span>
              <div className="w-8 h-8 rounded-xl bg-white border border-black/6 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              </div>
            </div>
            <div>
              <div className="text-3xl font-light text-nx-ink tracking-tight tabular-nums">
                {regionalPricing.cloud.priceDisplay}
                {regionalPricing.cloud.priceSubtext && (
                  <span className="text-sm text-black/45 font-normal">
                    {regionalPricing.cloud.priceSubtext}
                  </span>
                )}
              </div>
              <p className="text-xs text-black/60 leading-relaxed mt-2">
                Nexus Cloud ({regionalPricing.cloud.setupLabel}). Edge from{" "}
                {regionalPricing.edge.priceDisplay}/mo + one-time setup.
              </p>
            </div>
          </div>
        </div>

        {/* Clear Separation Strip: Operating Expenses vs. Revenue Opportunities */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-nx-alt/70 border border-black/6 text-black/68 leading-relaxed">
            <strong className="text-nx-ink">Operating expenses &amp; capacity kept separate:</strong>{" "}
            Freed labor capacity does not automatically equal payroll reduction. Any direct
            software or operating cost savings are modeled separately in the full calculator.
          </div>
          <div className="p-4 rounded-xl bg-nx-alt/70 border border-black/6 text-black/68 leading-relaxed">
            <strong className="text-nx-ink">Potential revenue opportunities:</strong> Faster inquiry
            response and organized follow-ups can support revenue growth, but hypothetical revenue
            is never blended into time-recovery estimates.
          </div>
        </div>

        {/* Footer Note + Link to Detailed Calculator */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-black/6">
          <p className="text-xs text-black/55 leading-relaxed">
            Illustrative estimates based on industry task volumes, regional employer labor rates,
            and stated assumptions. Actual results vary by business.
          </p>
          <Link
            href="/pricing#calculator"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium uppercase tracking-wider hover:bg-nx-accent-hover transition-colors shadow-xs"
          >
            <span>Open Full Impact Calculator</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
