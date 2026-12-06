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
  const { countryCode, regionCode, industryId, setIndustryId } = useMarket()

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
                Illustrative Business Scenario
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

        {/* 3 Primary KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 1. Tasks Handled */}
          <div className="p-6 rounded-2xl bg-nx-alt border border-black/7 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-black/55 font-medium">
                Tasks Handled
              </span>
              <div className="w-8 h-8 rounded-xl bg-white border border-black/6 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              </div>
            </div>
            <div>
              <div className="text-4xl font-light text-nx-ink tracking-tight tabular-nums">
                {calculated.totalCompletedTasks.toLocaleString(calculated.locale)}
              </div>
              <p className="text-xs text-black/60 leading-relaxed mt-2">
                Monthly completed Nexus-assisted workflows.
              </p>
            </div>
          </div>

          {/* 2. Staff Time Recovered */}
          <div className="p-6 rounded-2xl bg-nx-alt border border-black/7 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-black/55 font-medium">
                Staff Time Recovered
              </span>
              <div className="w-8 h-8 rounded-xl bg-white border border-black/6 flex items-center justify-center">
                <Clock className="w-4 h-4 text-sky-600" aria-hidden="true" />
              </div>
            </div>
            <div>
              <div className="text-4xl font-light text-nx-ink tracking-tight tabular-nums">
                {calculated.totalRecoveredHours.toFixed(1)} hrs
              </div>
              <p className="text-xs text-black/60 leading-relaxed mt-2">
                Estimated monthly hours freed after accounting for remaining employee work.
              </p>
            </div>
          </div>

          {/* 3. Estimated Labor Value */}
          <div className="p-6 rounded-2xl bg-emerald-50/55 border border-emerald-200/75 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-900/80 font-medium">
                Estimated Labor Value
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
              </div>
              <p className="text-xs text-emerald-900/75 leading-relaxed mt-2">
                The monetary value of recovered working capacity, calculated using fully loaded employer labor costs.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Note + Link to Detailed Calculator */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-black/6">
          <p className="text-xs text-black/55 leading-relaxed">
            Illustrative estimates based on task volumes, staff time, and employer labor costs. Actual results vary.
          </p>
          <Link
            href="/pricing#calculator"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium uppercase tracking-wider hover:bg-nx-accent-hover transition-colors shadow-xs"
          >
            <span>See How We Calculate It</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
