"use client"

import React, { useState } from "react"
import {
  CheckCircle2,
  Clock,
  DollarSign,
  TrendingUp,
  Info,
  BarChart3,
  Users,
  ChevronDown,
  Percent,
  ArrowRight,
} from "lucide-react"
import { Tag } from "@/components/shared-ui"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"
import { useMarket } from "@/components/market-provider"
import { MarketSelector } from "@/components/market-selector"
import { getImpactMessages } from "@/lib/i18n/messages"
import {
  BusinessImpactDataset,
  DEMO_INDUSTRY_SCENARIOS,
  DemoIndustryId,
  calculateBusinessImpact,
  formatCurrencyWhole,
  formatCurrencyExact,
  formatHours,
} from "@/lib/business-impact"

interface InfoPopoverProps {
  id: string
  label: string
  text: string
  isOpen: boolean
  onToggle: () => void
  align?: "left" | "right"
}

function MetricInfoButton({
  id,
  label,
  text,
  isOpen,
  onToggle,
  align = "right",
}: InfoPopoverProps) {
  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onToggle()
        }}
        aria-expanded={isOpen}
        aria-controls={id}
        aria-label={label}
        className="w-5 h-5 rounded-full inline-flex items-center justify-center text-black/40 hover:text-black/80 hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-nx-accent transition-colors cursor-pointer"
      >
        <Info className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          id={id}
          role="region"
          aria-label={label}
          className={`absolute z-40 top-full mt-1.5 w-64 sm:w-72 p-3 rounded-xl bg-nx-ink text-white text-[11px] leading-relaxed shadow-xl border border-white/10 ${
            align === "left" ? "left-0" : "right-0"
          }`}
        >
          {text}
        </div>
      )}
    </div>
  )
}

export interface NexusBusinessImpactPreviewProps {
  id?: string
  scenarios?: BusinessImpactDataset[]
  heading?: string
  subheading?: string
  isLoading?: boolean
  emptyMessage?: string
}

export function NexusBusinessImpactPreview({
  id = "calculator",
  scenarios = DEMO_INDUSTRY_SCENARIOS,
  heading,
  subheading,
  isLoading = false,
  emptyMessage = "No business impact data is available for this reporting period yet.",
}: NexusBusinessImpactPreviewProps) {
  const [comparisonMode, setComparisonMode] = useState<"category" | "role">("category")
  const [openInfoId, setOpenInfoId] = useState<"labor" | "reduction" | null>(null)
  const [showMethodology, setShowMethodology] = useState(false)
  const [employerAllowancePct, setEmployerAllowancePct] = useState<number>(18)
  const [volumeScalePct, setVolumeScalePct] = useState<number>(100)
  const [comparePlan, setComparePlan] = useState<"cloud" | "edge">("cloud")

  const { countryCode, regionCode, industryId, setIndustryId, market, regionalPricing } =
    useMarket()
  const messages = getImpactMessages(market.defaultLocale)
  const resolvedHeading = heading ?? messages.heading
  const resolvedSubheading = subheading ?? messages.subheading

  if (isLoading) {
    return (
      <section
        id={id}
        className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-nx-alt"
        aria-busy="true"
        aria-label="Loading business impact metrics"
      >
        <div className="max-w-6xl mx-auto space-y-6 animate-pulse motion-reduce:animate-none">
          <div className="h-6 w-48 bg-black/8 rounded" />
          <div className="h-10 w-96 max-w-full bg-black/10 rounded" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-28 rounded-2xl bg-white border border-black/6" />
            ))}
          </div>
          <div className="h-64 rounded-2xl bg-white border border-black/6" />
        </div>
      </section>
    )
  }

  if (!scenarios || scenarios.length === 0) {
    return (
      <section
        id={id}
        className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-nx-alt"
      >
        <div className="max-w-3xl mx-auto rounded-2xl bg-white border border-black/8 p-8 text-center space-y-3">
          <BarChart3 className="w-7 h-7 text-black/35 mx-auto" aria-hidden="true" />
          <h2 className="text-xl font-light text-nx-ink">{resolvedHeading}</h2>
          <p className="text-xs sm:text-sm text-black/60">{emptyMessage}</p>
        </div>
      </section>
    )
  }

  const rawScenario =
    scenarios.find((s) => s.industryId === industryId) ?? scenarios[0]
  const scaledScenario: BusinessImpactDataset =
    volumeScalePct === 100
      ? rawScenario
      : {
          ...rawScenario,
          categories: rawScenario.categories.map((cat) => ({
            ...cat,
            eligibleCompletedTasks: Math.max(
              1,
              Math.round((cat.eligibleCompletedTasks * volumeScalePct) / 100)
            ),
          })),
        }

  const calculated = calculateBusinessImpact(scaledScenario, {
    countryCode,
    regionCode,
    employerCostAllowancePct: employerAllowancePct,
  })
  const activeScenario = scaledScenario
  const isIllustrative = activeScenario.source === "illustrative-demo"

  const selectedPlanTier =
    comparePlan === "edge" ? regionalPricing.edge : regionalPricing.cloud
  const selectedPlanMonthly = selectedPlanTier.monthlyAmount
  const selectedPlanSetup = selectedPlanTier.setupFeeAmount ?? 0
  const capacityAfterSelectedPlan =
    selectedPlanMonthly !== null
      ? calculated.financials.estimatedRecoveredLaborCapacityValue -
        selectedPlanMonthly -
        calculated.financials.otherKnownNexusCosts
      : null

  const comparisonItems =
    comparisonMode === "category"
      ? calculated.categories.map((c) => ({
          id: c.id,
          label: c.label,
          sublabel: `${c.eligibleCompletedTasks} tasks`,
          beforeHours: c.manualHours,
          withNexusHours: c.withNexusHours,
          recoveredHours: c.recoveredHours,
        }))
      : calculated.staffRoles.map((r) => ({
          id: r.roleId,
          label: r.roleTitle,
          sublabel: `${formatCurrencyExact(r.fullyLoadedHourlyCost, calculated.currency, calculated.locale)}/hr loaded`,
          beforeHours: r.manualHours,
          withNexusHours: r.withNexusHours,
          recoveredHours: r.recoveredHours,
        }))

  const maxComparisonHours =
    comparisonMode === "category"
      ? Math.max(calculated.maxCategoryHours, 1)
      : Math.max(calculated.maxRoleHours, 1)

  return (
    <section
      id={id}
      className="py-24 sm:py-28 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-nx-alt"
      onClick={() => {
        if (openInfoId) setOpenInfoId(null)
      }}
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <PixelIcon type="platform" size={34} />
              <Tag>{messages.sectionTag}</Tag>
              {isIllustrative && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/8 text-[10px] font-mono uppercase tracking-wider text-black/65">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  {messages.dataBadge}
                </span>
              )}
            </div>
            <RevealText className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-nx-ink">
              {resolvedHeading}
            </RevealText>
            <p className="text-sm sm:text-base text-black/68 leading-relaxed max-w-2xl">
              {resolvedSubheading}
            </p>
          </div>

          {/* Market & Industry Controls */}
          <div className="flex flex-col items-start lg:items-end gap-2.5 self-start lg:self-auto">
            {/* Country / Region / Currency Selector */}
            <MarketSelector />

            {/* Industry Selector */}
            {scenarios.length > 1 && (
              <div
                role="tablist"
                aria-label="Select business industry scenario"
                className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-black/8 shadow-2xs"
              >
                {scenarios.map((scenario) => {
                  const sId = scenario.industryId as DemoIndustryId
                  const isSelected = sId === activeScenario.industryId
                  return (
                    <button
                      key={scenario.tenantId}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        setIndustryId(sId)
                        setOpenInfoId(null)
                      }}
                      className={`min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-medium transition-all motion-reduce:transition-none cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? "bg-nx-ink text-white shadow-xs"
                          : "text-black/60 hover:text-nx-ink hover:bg-nx-alt"
                      }`}
                    >
                      {scenario.industryLabel}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* Interactive Assumption Controls */}
        <div className="rounded-2xl bg-white border border-black/7 shadow-2xs p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="calc-volume-scale" className="font-medium text-nx-ink">
                Monthly Task Volume Scale
              </label>
              <span className="font-mono text-black/70 tabular-nums">
                {volumeScalePct}% ({calculated.totalCompletedTasks.toLocaleString(calculated.locale)} tasks/mo)
              </span>
            </div>
            <input
              id="calc-volume-scale"
              type="range"
              min={50}
              max={200}
              step={10}
              value={volumeScalePct}
              onChange={(e) => setVolumeScalePct(Number(e.target.value))}
              className="w-full accent-black h-1.5 rounded-full cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-black/40 mt-1">
              <span>50% (Lighter month)</span>
              <span>100% (Baseline)</span>
              <span>200% (Peak)</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="calc-employer-load" className="font-medium text-nx-ink">
                Employer Cost Allowance (Payroll Load)
              </label>
              <span className="font-mono text-black/70 tabular-nums">
                +{employerAllowancePct}% over base wage
              </span>
            </div>
            <input
              id="calc-employer-load"
              type="range"
              min={0}
              max={35}
              step={1}
              value={employerAllowancePct}
              onChange={(e) => setEmployerAllowancePct(Number(e.target.value))}
              className="w-full accent-black h-1.5 rounded-full cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-black/40 mt-1">
              <span>0% (Wage only)</span>
              <span>18% (Illustrative)</span>
              <span>35% (Higher benefits/load)</span>
            </div>
          </div>
        </div>

        {/* 1. Primary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* KPI 1 — Tasks Completed */}
          <div className="p-5 rounded-2xl bg-white border border-black/7 shadow-2xs flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-black/55 font-medium">
                Tasks Completed
              </span>
              <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              </div>
            </div>
            <div>
              <div className="text-3xl font-light text-nx-ink tracking-tight tabular-nums">
                {calculated.totalCompletedTasks.toLocaleString("en-CA")}
              </div>
              <p className="text-xs text-black/60 mt-1">
                Eligible Nexus-Assisted Workflows
              </p>
            </div>
          </div>

          {/* KPI 2 — Staff Hours Recovered */}
          <div className="p-5 rounded-2xl bg-white border border-black/7 shadow-2xs flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-black/55 font-medium">
                Estimated Staff Hours Recovered
              </span>
              <div className="w-7 h-7 rounded-lg bg-sky-50 border border-sky-200/70 flex items-center justify-center">
                <Clock className="w-4 h-4 text-sky-600" aria-hidden="true" />
              </div>
            </div>
            <div>
              <div className="text-3xl font-light text-nx-ink tracking-tight tabular-nums">
                {calculated.totalRecoveredHours.toFixed(1)} hrs
              </div>
              <p className="text-xs text-black/60 mt-1">
                Net time saved after staff review
              </p>
            </div>
          </div>

          {/* KPI 3 — Estimated Recovered Labor Capacity Value */}
          <div className="p-5 rounded-2xl bg-white border border-black/7 shadow-2xs flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 min-w-0">
                <span className="text-[10px] font-mono uppercase tracking-wider text-black/55 font-medium truncate">
                  Recovered Labor Capacity Value
                </span>
                <MetricInfoButton
                  id="section-impact-info-labor"
                  label="Explain Estimated Recovered Labor Capacity Value"
                  text={`Sum of role-level time recovered multiplied by each position's fully loaded hourly employer cost (base wage + ${employerAllowancePct}% employer cost allowance). Represents freed working capacity, not automatic payroll reduction.`}
                  isOpen={openInfoId === "labor"}
                  onToggle={() =>
                    setOpenInfoId((prev) => (prev === "labor" ? null : "labor"))
                  }
                  align="left"
                />
              </div>
              <div className="w-7 h-7 rounded-lg bg-slate-100 border border-black/6 flex items-center justify-center shrink-0">
                <DollarSign className="w-4 h-4 text-slate-700" aria-hidden="true" />
              </div>
            </div>
            <div>
              <div className="text-3xl font-light text-nx-ink tracking-tight tabular-nums">
                {formatCurrencyWhole(
                  calculated.financials.estimatedRecoveredLaborCapacityValue,
                  calculated.currency,
                  calculated.locale
                )}
              </div>
              <p className="text-xs text-black/60 mt-1">
                {messages.capacityValueSub}
              </p>
            </div>
          </div>

          {/* KPI 4 — Estimated Staff Time Reduction (%) */}
          <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 shadow-2xs flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 min-w-0">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-900/80 font-medium truncate">
                  {messages.timeReductionTitle}
                </span>
                <MetricInfoButton
                  id="section-impact-info-reduction"
                  label="Explain Estimated Staff Time Reduction"
                  text="Calculated dynamically from the scenario as Net Hours Recovered divided by Total Manual Baseline Hours × 100."
                  isOpen={openInfoId === "reduction"}
                  onToggle={() =>
                    setOpenInfoId((prev) => (prev === "reduction" ? null : "reduction"))
                  }
                  align="right"
                />
              </div>
              <div className="w-7 h-7 rounded-lg bg-white border border-emerald-200 flex items-center justify-center shrink-0">
                <Percent className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              </div>
            </div>
            <div>
              <div className="text-3xl font-medium text-emerald-950 tracking-tight tabular-nums">
                {calculated.timeReductionPct.toFixed(1)}%
              </div>
              <p className="text-xs text-emerald-900/75 mt-1">
                {messages.timeReductionSub}
              </p>
            </div>
          </div>
        </div>

        {/* 1B. Separate Pricing Comparison Subsection */}
        <div className="rounded-2xl bg-white border border-black/7 shadow-2xs p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-nx-alt border border-black/6 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-nx-ink/75" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-medium text-nx-ink">
                  {messages.comparePricingTitle}
                </h3>
                <p className="text-xs text-black/55">
                  {regionalPricing.cloud.isApproved
                    ? "Compares estimated monthly labor capacity value against approved regional Nexus Cloud pricing. Not realized payroll savings or guaranteed profit."
                    : "Official regional subscription pricing is separate from estimated labor capacity value."}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Select Nexus plan to compare"
                className="inline-flex items-center p-1 rounded-xl bg-nx-alt border border-black/6"
              >
                {(["cloud", "edge"] as const).map((planKey) => (
                  <button
                    key={planKey}
                    type="button"
                    onClick={() => setComparePlan(planKey)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                      comparePlan === planKey
                        ? "bg-white text-nx-ink shadow-2xs border border-black/8"
                        : "text-black/55 hover:text-nx-ink"
                    }`}
                  >
                    {planKey === "cloud" ? "Nexus Cloud" : "Nexus Edge"}
                  </button>
                ))}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-black/50 bg-nx-alt px-2.5 py-1 rounded-full border border-black/6">
                {market.countryName} · {calculated.currency}
              </span>
            </div>
          </div>

          {selectedPlanMonthly !== null && capacityAfterSelectedPlan !== null ? (
            <div className="pt-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-3.5 rounded-xl bg-nx-alt border border-black/5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-black/50">
                    Est. Monthly Capacity Value
                  </div>
                  <div className="text-lg font-medium text-nx-ink mt-1 tabular-nums">
                    {formatCurrencyWhole(
                      calculated.financials.estimatedRecoveredLaborCapacityValue,
                      calculated.currency,
                      calculated.locale
                    )}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-nx-alt border border-black/5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-black/50">
                    {comparePlan === "edge" ? "Nexus Edge Monthly Fee" : "Nexus Cloud Plan Cost"}
                  </div>
                  <div className="text-lg font-medium text-nx-ink mt-1 tabular-nums">
                    −{formatCurrencyWhole(
                      selectedPlanMonthly,
                      calculated.currency,
                      calculated.locale
                    )}
                    <span className="text-xs font-normal text-black/50">/mo</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-nx-alt border border-black/5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-black/50">
                    {selectedPlanSetup > 0 ? "One-Time Setup Fee" : "Other Incremental Costs"}
                  </div>
                  <div className="text-lg font-medium text-nx-ink mt-1 tabular-nums">
                    {selectedPlanSetup > 0
                      ? formatCurrencyWhole(
                          selectedPlanSetup,
                          calculated.currency,
                          calculated.locale
                        )
                      : formatCurrencyWhole(
                          calculated.financials.otherKnownNexusCosts,
                          calculated.currency,
                          calculated.locale
                        )}
                    <span className="text-xs font-normal text-black/50">
                      {selectedPlanSetup > 0 ? " once" : "/mo"}
                    </span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/75">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-900/80">
                    Capacity Value After Plan Cost
                  </div>
                  <div className="text-lg font-semibold text-emerald-950 mt-1 tabular-nums">
                    {formatCurrencyWhole(
                      capacityAfterSelectedPlan,
                      calculated.currency,
                      calculated.locale
                    )}
                    <span className="text-xs font-normal text-emerald-900/70">/mo</span>
                  </div>
                </div>
              </div>
              {selectedPlanSetup > 0 && (
                <p className="text-[11px] text-black/50">
                  Note: Nexus Edge includes a separate {formatCurrencyWhole(selectedPlanSetup, calculated.currency, calculated.locale)} one-time setup fee shown independently above rather than amortized into monthly subscription charges.
                </p>
              )}
            </div>
          ) : (
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-sm font-medium text-nx-ink">
                  Request a Quote for Regional Plan Pricing
                </div>
                <p className="text-xs text-black/60 leading-relaxed max-w-2xl">
                  Your estimated monthly labor capacity value ({formatCurrencyWhole(calculated.financials.estimatedRecoveredLaborCapacityValue, calculated.currency, calculated.locale)}) is shown independently above.
                </p>
              </div>
              <a
                href="#contact"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium uppercase tracking-wider hover:bg-nx-accent-hover transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* 2. Middle: Task & Staff Breakdown */}
        <div className="rounded-2xl bg-white border border-black/7 shadow-xs overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-black/6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-medium text-nx-ink">
                Task &amp; Staff Role Breakdown
              </h3>
              <p className="text-xs text-black/60 mt-0.5">
                Each workflow is counted once; participating roles use base wage + {employerAllowancePct}% employer cost allowance.
              </p>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-black/45 bg-nx-alt px-2.5 py-1 rounded-full border border-black/6">
              Simple Mode · +{employerAllowancePct}% Employer Load
            </span>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-black/6 bg-nx-alt/60 text-[10px] font-mono uppercase tracking-wider text-black/55">
                  <th className="py-3 px-6 font-medium">Task Category</th>
                  <th className="py-3 px-4 font-medium text-right">Volume</th>
                  <th className="py-3 px-4 font-medium">Staff Position(s)</th>
                  <th className="py-3 px-4 font-medium text-right">Manual / Task</th>
                  <th className="py-3 px-4 font-medium text-right">With Nexus</th>
                  <th className="py-3 px-4 font-medium text-right">Recovered</th>
                  <th className="py-3 px-6 font-medium text-right">Capacity Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 text-xs">
                {calculated.categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-nx-alt/40 transition-colors">
                    <td className="py-3.5 px-6 font-medium text-nx-ink">
                      {cat.label}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-black/70 tabular-nums">
                      {cat.eligibleCompletedTasks}
                    </td>
                    <td className="py-3.5 px-4 text-black/70">
                      <div className="flex flex-wrap gap-1.5">
                        {cat.roleContributions.map((rc) => (
                          <span
                            key={`${cat.id}-${rc.roleId}`}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-nx-alt border border-black/6 text-[11px] text-black/75"
                          >
                            {rc.roleTitle}
                            <span className="text-black/40 font-mono text-[10px]">
                              ({formatCurrencyExact(rc.resolvedLaborCost.fullyLoadedHourlyCost, calculated.currency, calculated.locale)}/h loaded)
                            </span>
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-black/65 tabular-nums">
                      {cat.totalManualMinutesPerTask.toFixed(1)} min
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-black/65 tabular-nums">
                      {cat.totalWithNexusMinutesPerTask.toFixed(1)} min
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-medium text-emerald-800 tabular-nums">
                      {formatHours(cat.recoveredHours, calculated.locale)}
                    </td>
                    <td className="py-3.5 px-6 text-right font-mono font-medium text-nx-ink tabular-nums">
                      {formatCurrencyWhole(cat.financialValue, calculated.currency, calculated.locale)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-black/6">
            {calculated.categories.map((cat) => (
              <div key={cat.id} className="p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-medium text-nx-ink">{cat.label}</div>
                    <div className="text-[11px] text-black/55 mt-0.5">
                      {cat.eligibleCompletedTasks} tasks · {cat.primaryRolesLabel}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-mono font-medium text-nx-ink tabular-nums">
                      {formatCurrencyWhole(cat.financialValue, calculated.currency, calculated.locale)}
                    </div>
                    <div className="text-[11px] font-mono text-emerald-700 tabular-nums">
                      {formatHours(cat.recoveredHours, calculated.locale)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] text-black/55 bg-nx-alt rounded-lg px-3 py-1.5">
                  <span>Manual: {cat.totalManualMinutesPerTask.toFixed(1)} min</span>
                  <span>With Nexus: {cat.totalWithNexusMinutesPerTask.toFixed(1)} min</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Bottom: Comparison Chart + Staff Participation View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Before Nexus vs. With Nexus Comparison (7 cols) */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-black/7 shadow-xs flex flex-col justify-between space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-medium text-nx-ink">
                  Before Nexus vs. With Nexus
                </h3>
                <p className="text-xs text-black/55 mt-0.5">
                  Estimated monthly staff hours spent on selected workflows
                </p>
              </div>

              <div
                role="group"
                aria-label="Comparison grouping"
                className="inline-flex items-center p-1 rounded-xl bg-nx-alt border border-black/6"
              >
                <button
                  type="button"
                  onClick={() => setComparisonMode("category")}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                    comparisonMode === "category"
                      ? "bg-white text-nx-ink shadow-2xs border border-black/8"
                      : "text-black/55 hover:text-nx-ink"
                  }`}
                >
                  By task category
                </button>
                <button
                  type="button"
                  onClick={() => setComparisonMode("role")}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                    comparisonMode === "role"
                      ? "bg-white text-nx-ink shadow-2xs border border-black/8"
                      : "text-black/55 hover:text-nx-ink"
                  }`}
                >
                  By staff position
                </button>
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-4 text-[11px] text-black/65">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-300" aria-hidden="true" />
                Before Nexus (Manual)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600" aria-hidden="true" />
                With Nexus (Staff Review)
              </span>
            </div>

            {/* Horizontal Bars */}
            <div className="space-y-4">
              {comparisonItems.map((item) => {
                const beforePct = Math.max(
                  6,
                  Math.round((item.beforeHours / maxComparisonHours) * 100)
                )
                const withPct = Math.max(
                  4,
                  Math.round((item.withNexusHours / maxComparisonHours) * 100)
                )
                return (
                  <div key={item.id} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-nx-ink truncate">
                        {item.label}{" "}
                        <span className="text-[11px] font-normal text-black/45">
                          ({item.sublabel})
                        </span>
                      </span>
                      <span className="font-mono text-[11px] text-emerald-800 shrink-0 tabular-nums">
                        −{item.recoveredHours.toFixed(1)} hrs saved
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 rounded-full bg-black/5 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-slate-300 transition-all duration-500 motion-reduce:transition-none"
                            style={{ width: `${beforePct}%` }}
                          />
                        </div>
                        <span className="w-14 text-right font-mono text-[10px] text-black/55 tabular-nums">
                          {item.beforeHours.toFixed(1)}h
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 rounded-full bg-black/5 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-emerald-600 transition-all duration-500 motion-reduce:transition-none"
                            style={{ width: `${withPct}%` }}
                          />
                        </div>
                        <span className="w-14 text-right font-mono text-[10px] text-emerald-800 tabular-nums">
                          {item.withNexusHours.toFixed(1)}h
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right: Staff Participation View & Methodology (5 cols) */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-black/7 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-nx-alt border border-black/7 flex items-center justify-center">
                    <Users className="w-4 h-4 text-nx-ink/75" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-medium text-nx-ink">
                    Staff Capacity Recovered
                  </h3>
                </div>
              </div>

              <p className="text-xs text-black/68 leading-relaxed">
                {activeScenario.staffParticipationSummary}
              </p>

              <div className="space-y-2">
                {calculated.staffRoles.map((role) => (
                  <div
                    key={role.roleId}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-nx-alt border border-black/5"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-nx-ink truncate">
                        {role.roleTitle}
                      </div>
                      <div className="text-[10px] font-mono text-black/45">
                        Base {formatCurrencyExact(role.baseHourlyWage, calculated.currency, calculated.locale)} + {formatCurrencyExact(role.additionalEmployerCostPerHour, calculated.currency, calculated.locale)} load = {formatCurrencyExact(role.fullyLoadedHourlyCost, calculated.currency, calculated.locale)}/hr
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs font-mono font-semibold text-emerald-800 tabular-nums">
                        {formatHours(role.recoveredHours, calculated.locale)} / mo
                      </div>
                      <div className="text-[10px] font-mono text-black/55 tabular-nums">
                        {formatCurrencyWhole(role.financialValue, calculated.currency, calculated.locale)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-black/6 space-y-3">
              <p className="text-[11px] text-black/55 leading-relaxed">
                {activeScenario.outcomeSummary} Recovered time represents available staff capacity to reinvest in higher-value work—not employee replacement or automatic payroll reduction.
              </p>

              <div>
                <button
                  type="button"
                  onClick={() => setShowMethodology((v) => !v)}
                  aria-expanded={showMethodology}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-nx-ink/75 hover:text-nx-ink cursor-pointer"
                >
                  <span>How these estimates were calculated</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      showMethodology ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {showMethodology && (
                  <div className="mt-2.5 p-3.5 rounded-xl bg-nx-alt border border-black/6 text-[11px] text-black/65 leading-relaxed space-y-1.5">
                    <p>
                      <strong className="text-nx-ink font-medium">Fully loaded employer cost ({market.countryName} · {calculated.currency}):</strong>{" "}
                      {market.employerCostNote}
                    </p>
                    <p>
                      <strong className="text-nx-ink font-medium">Role-level task formula:</strong>{" "}
                      Recovered Hours = Eligible Tasks × Net Minutes Recovered ÷ 60. Recovered Value = Recovered Hours × Fully Loaded Hourly Cost. Each task is counted once without double-counting overlapping steps.
                    </p>
                    <p>
                      <strong className="text-nx-ink font-medium">Separate financial categories:</strong>{" "}
                      Estimated Recovered Labor Capacity Value ({formatCurrencyWhole(calculated.financials.estimatedRecoveredLaborCapacityValue, calculated.currency, calculated.locale)}) is tracked separately from Realized Payroll Savings and Additional Revenue.{" "}
                      {calculated.financials.estimatedCapacityValueAfterNexusCosts !== null && calculated.totalNexusCosts !== null
                        ? `Subtracting the sample ${formatCurrencyWhole(calculated.totalNexusCosts, calculated.currency, calculated.locale)}/mo subscription yields ${formatCurrencyWhole(calculated.financials.estimatedCapacityValueAfterNexusCosts, calculated.currency, calculated.locale)} in illustrative capacity value after Nexus costs—not verified profit or realized cash savings.`
                        : market.pricing.pricingNote}
                    </p>
                    <p className="text-black/50">
                      <strong className="text-nx-ink font-medium">Regional profile ({regionCode}):</strong>{" "}
                      {market.compliance.taxRegimeLabel} · {market.compliance.privacyFrameworkLabel} · Data residency: {market.compliance.dataResidencyRegion}.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
