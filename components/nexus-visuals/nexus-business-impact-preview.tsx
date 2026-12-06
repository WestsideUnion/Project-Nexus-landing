"use client"

import React, { useState } from "react"
import {
  CheckCircle2,
  Clock,
  DollarSign,
  TrendingUp,
  Info,
  BarChart3,
  ChevronDown,
} from "lucide-react"
import {
  BusinessImpactDataset,
  DEMO_INDUSTRY_SCENARIOS,
  calculateBusinessImpact,
  formatCadExact,
  formatCadWhole,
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
          className={`absolute z-40 top-full mt-1.5 w-60 sm:w-64 p-3 rounded-xl bg-nx-ink text-white text-[11px] leading-relaxed shadow-xl border border-white/10 ${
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
  scenarios?: BusinessImpactDataset[]
  heading?: string
  subheading?: string
  isLoading?: boolean
  emptyMessage?: string
}

export function NexusBusinessImpactPreview({
  scenarios = DEMO_INDUSTRY_SCENARIOS,
  heading = "See What Nexus Could Do for Your Business",
  subheading = "Your Monthly Business Impact",
  isLoading = false,
  emptyMessage = "No business impact data is available for this period yet.",
}: NexusBusinessImpactPreviewProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [chartView, setChartView] = useState<"categories" | "comparison">("categories")
  const [openInfoId, setOpenInfoId] = useState<"labor" | "net" | null>(null)
  const [showBreakdown, setShowBreakdown] = useState(false)

  if (isLoading) {
    return (
      <div
        className="w-full rounded-2xl bg-white/95 backdrop-blur-md border border-black/8 p-5 sm:p-6 shadow-xl space-y-4 animate-pulse motion-reduce:animate-none"
        aria-busy="true"
        aria-label="Loading business impact metrics"
      >
        <div className="h-4 w-40 bg-black/8 rounded" />
        <div className="h-6 w-64 bg-black/10 rounded" />
        <div className="grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-xl bg-nx-alt border border-black/5" />
          ))}
        </div>
        <div className="h-28 rounded-xl bg-nx-alt border border-black/5" />
      </div>
    )
  }

  if (!scenarios || scenarios.length === 0) {
    return (
      <div className="w-full rounded-2xl bg-white/95 backdrop-blur-md border border-black/8 p-6 sm:p-8 shadow-xl text-center space-y-2">
        <BarChart3 className="w-6 h-6 text-black/35 mx-auto" aria-hidden="true" />
        <h2 className="text-base font-medium text-nx-ink">{heading}</h2>
        <p className="text-xs text-black/60 max-w-sm mx-auto">{emptyMessage}</p>
      </div>
    )
  }

  const activeScenario = scenarios[selectedIndex] ?? scenarios[0]
  const calculated = calculateBusinessImpact(activeScenario)
  const isIllustrative = activeScenario.source === "illustrative-demo"

  const maxComparisonHours = activeScenario.historicalComparison
    ? Math.max(
        activeScenario.historicalComparison.beforeNexusHours,
        activeScenario.historicalComparison.withNexusHours,
        1
      )
    : 1

  const allowancePct = calculated.positions[0]?.employerAllowancePct

  return (
    <div
      className="w-full rounded-2xl bg-white/95 backdrop-blur-md border border-black/8 p-5 sm:p-6 shadow-xl space-y-4"
      onClick={() => {
        if (openInfoId) setOpenInfoId(null)
      }}
    >
      {/* Top Header */}
      <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-black/6">
        <div className="space-y-0.5 min-w-0">
          <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-black/50 font-medium">
            {subheading}
          </p>
          <h2 className="text-base sm:text-lg font-medium text-nx-ink tracking-tight leading-snug">
            {heading}
          </h2>
        </div>

        {isIllustrative && (
          <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50/90 border border-amber-200/80 text-[10px] font-mono uppercase tracking-wider text-amber-900">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" aria-hidden="true" />
            Illustrative Demo Data
          </span>
        )}
      </div>

      {/* Industry Selector Tabs */}
      {scenarios.length > 1 && (
        <div
          role="tablist"
          aria-label="Select business industry scenario"
          className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 rounded-xl bg-nx-alt border border-black/6"
        >
          {scenarios.map((scenario, idx) => {
            const isSelected = idx === selectedIndex
            return (
              <button
                key={scenario.tenantId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedIndex(idx)
                  setOpenInfoId(null)
                }}
                className={`min-h-[34px] px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all motion-reduce:transition-none cursor-pointer truncate ${
                  isSelected
                    ? "bg-white text-nx-ink shadow-xs border border-black/8"
                    : "text-black/55 hover:text-nx-ink"
                }`}
              >
                {scenario.industryLabel}
              </button>
            )
          })}
        </div>
      )}

      {/* 4 Primary KPI Cards */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {/* KPI 1 — Tasks Completed */}
        <div className="p-3 sm:p-3.5 rounded-xl bg-nx-alt/80 border border-black/6 flex flex-col justify-between space-y-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-black/55 font-medium">
              Tasks Completed
            </span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-light text-nx-ink tracking-tight tabular-nums">
              {calculated.totalCompletedTasks.toLocaleString("en-CA")} Tasks
            </div>
            <p className="text-[11px] text-black/60 leading-snug mt-0.5">
              Nexus-Assisted Tasks
            </p>
          </div>
        </div>

        {/* KPI 2 — Time Recovered */}
        <div className="p-3 sm:p-3.5 rounded-xl bg-nx-alt/80 border border-black/6 flex flex-col justify-between space-y-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-black/55 font-medium">
              Time Recovered
            </span>
            <Clock className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-light text-nx-ink tracking-tight tabular-nums">
              {formatHours(calculated.totalRecoveredHours)}
            </div>
            <p className="text-[11px] text-black/60 leading-snug mt-0.5">
              Estimated Staff Time Recovered
            </p>
          </div>
        </div>

        {/* KPI 3 — Fully Loaded Labor Capacity Value */}
        <div className="p-3 sm:p-3.5 rounded-xl bg-nx-alt/80 border border-black/6 flex flex-col justify-between space-y-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1 min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-wider text-black/55 font-medium truncate">
                Capacity Value
              </span>
              <MetricInfoButton
                id="impact-info-labor"
                label="Explain Estimated Recovered Labor Capacity Value"
                text="Estimated value uses fully loaded employer labor cost (base wage plus hypothetical employer payroll, vacation, and benefit allowance) multiplied by recovered staff hours. It represents freed capacity, not automatically payroll savings."
                isOpen={openInfoId === "labor"}
                onToggle={() =>
                  setOpenInfoId((prev) => (prev === "labor" ? null : "labor"))
                }
                align="left"
              />
            </div>
            <DollarSign className="w-3.5 h-3.5 text-slate-600 shrink-0" aria-hidden="true" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-light text-nx-ink tracking-tight tabular-nums">
              {formatCadWhole(calculated.financials.estimatedRecoveredLaborCapacityValue)}
            </div>
            <p className="text-[11px] text-black/60 leading-snug mt-0.5">
              Recovered Labor Capacity Value
            </p>
          </div>
        </div>

        {/* KPI 4 — Value After Nexus Cost */}
        <div className="p-3 sm:p-3.5 rounded-xl bg-emerald-50/55 border border-emerald-200/75 flex flex-col justify-between space-y-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1 min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-900/75 font-medium truncate">
                After Nexus Cost
              </span>
              <MetricInfoButton
                id="impact-info-net"
                label="Explain Estimated Value After Subscription"
                text="This illustration subtracts the sample monthly Nexus subscription fee from estimated recovered labor capacity value. It does not represent guaranteed profit or realized cash savings."
                isOpen={openInfoId === "net"}
                onToggle={() =>
                  setOpenInfoId((prev) => (prev === "net" ? null : "net"))
                }
                align="right"
              />
            </div>
            <TrendingUp className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-medium text-emerald-950 tracking-tight tabular-nums">
              {formatCadWhole(calculated.financials.estimatedValueAfterNexusCosts)}
            </div>
            <p className="text-[11px] text-emerald-900/75 leading-snug mt-0.5">
              Estimated Value After Subscription
            </p>
          </div>
        </div>
      </div>

      {/* Compact Business Impact Chart */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-nx-alt/65 border border-black/6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-nx-ink">
            Where Your Time Could Be Recovered
          </span>

          {activeScenario.historicalComparison && (
            <div className="inline-flex items-center p-0.5 rounded-lg bg-white border border-black/8">
              <button
                type="button"
                onClick={() => setChartView("categories")}
                className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition-colors cursor-pointer ${
                  chartView === "categories"
                    ? "bg-nx-ink text-white"
                    : "text-black/55 hover:text-nx-ink"
                }`}
              >
                By Category
              </button>
              <button
                type="button"
                onClick={() => setChartView("comparison")}
                className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition-colors cursor-pointer ${
                  chartView === "comparison"
                    ? "bg-nx-ink text-white"
                    : "text-black/55 hover:text-nx-ink"
                }`}
              >
                Before vs With Nexus
              </button>
            </div>
          )}
        </div>

        {chartView === "categories" || !activeScenario.historicalComparison ? (
          <div className="space-y-2.5">
            {calculated.categories.map((cat) => {
              const pct =
                calculated.maxCategoryHours > 0
                  ? Math.max(8, Math.round((cat.recoveredHours / calculated.maxCategoryHours) * 100))
                  : 0
              return (
                <div key={cat.id} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-black/75 font-medium truncate">
                      {cat.label}
                    </span>
                    <span className="font-mono text-black/65 shrink-0 tabular-nums">
                      {cat.recoveredHours.toFixed(1)} hrs{" "}
                      <span className="text-black/40">
                        ({cat.eligibleCompletedTasks} tasks)
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-black/6 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-nx-accent transition-all duration-500 motion-reduce:transition-none"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-black/70 font-medium">Before Nexus (Manual Admin)</span>
                <span className="font-mono text-black/65 tabular-nums">
                  {activeScenario.historicalComparison.beforeNexusHours.toFixed(1)} hrs/mo
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-black/6 overflow-hidden">
                <div
                  className="h-full rounded-full bg-slate-400 transition-all duration-500 motion-reduce:transition-none"
                  style={{
                    width: `${Math.round(
                      (activeScenario.historicalComparison.beforeNexusHours / maxComparisonHours) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-emerald-900 font-medium">With Nexus (Staff Review Only)</span>
                <span className="font-mono text-emerald-800 tabular-nums">
                  {activeScenario.historicalComparison.withNexusHours.toFixed(1)} hrs/mo
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-black/6 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-500 motion-reduce:transition-none"
                  style={{
                    width: `${Math.max(
                      8,
                      Math.round(
                        (activeScenario.historicalComparison.withNexusHours / maxComparisonHours) * 100
                      )
                    )}%`,
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Expandable Transparency Breakdown */}
      <div className="rounded-xl border border-black/7 bg-nx-alt/45 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowBreakdown((prev) => !prev)}
          aria-expanded={showBreakdown}
          className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-[11px] font-medium text-nx-ink hover:bg-black/3 transition-colors cursor-pointer"
        >
          <span>
            How this is calculated · Fully loaded labor cost
            {typeof allowancePct === "number" ? ` (+${allowancePct}% hypothetical allowance)` : ""}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-black/50 transition-transform duration-200 motion-reduce:transition-none ${
              showBreakdown ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {showBreakdown && (
          <div className="px-3.5 pb-3.5 pt-2 border-t border-black/6 space-y-2.5 text-[11px]">
            <div className="space-y-1.5">
              {calculated.positions.map((pos) => (
                <div
                  key={pos.positionId}
                  className="p-2 rounded-lg bg-white border border-black/5 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-medium text-nx-ink">{pos.roleTitle}</div>
                    <div className="text-[10px] text-black/55 tabular-nums">
                      Base {formatCadExact(pos.baseHourlyWageCad)}/hr + Employer cost{" "}
                      {formatCadExact(pos.additionalEmployerCostPerHourCad)}/hr ={" "}
                      <span className="font-medium text-nx-ink">
                        {formatCadExact(pos.fullyLoadedHourlyCostCad)}/hr
                      </span>
                    </div>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div className="text-nx-ink font-medium">
                      {pos.recoveredHours.toFixed(1)} hrs
                    </div>
                    <div className="text-[10px] text-black/55">
                      {formatCadExact(pos.recoveredLaborCapacityValueCad)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1.5 border-t border-black/6 space-y-1 text-[10px] text-black/65 tabular-nums">
              <div className="flex justify-between">
                <span>Estimated Recovered Labor Capacity Value</span>
                <span className="font-mono font-medium text-nx-ink">
                  {formatCadExact(calculated.financials.estimatedRecoveredLaborCapacityValue)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Sample Monthly Nexus Subscription</span>
                <span className="font-mono">
                  -{formatCadExact(calculated.totalNexusCostsCad)}
                </span>
              </div>
              <div className="flex justify-between font-medium text-emerald-900 pt-1 border-t border-black/5">
                <span>Estimated Value After Subscription</span>
                <span className="font-mono">
                  {formatCadExact(calculated.financials.estimatedValueAfterNexusCosts)}
                </span>
              </div>
            </div>

            <p className="text-[10px] text-black/50 leading-relaxed">
              Simple Mode uses an illustrative employer-cost allowance (e.g., CPP/CPP2, EI, vacation, statutory holidays, workers&apos; comp, and benefits) and does not represent all Canadian employers. Recovered capacity is not automatically realized payroll savings or profit.
            </p>
          </div>
        )}
      </div>

      {/* Outcome Summary & Transparent Assumptions */}
      <div className="space-y-1 pt-0.5">
        <p className="text-xs text-black/70 leading-relaxed">
          {activeScenario.outcomeSummary}
        </p>
        <p className="text-[10px] text-black/45 leading-relaxed">
          Weighted avg. fully loaded cost {formatCadExact(calculated.weightedFullyLoadedHourlyCostCad)}/hr
          {" "}({formatCadExact(calculated.weightedBaseHourlyWageCad)} base +{" "}
          {formatCadExact(calculated.weightedAdditionalEmployerCostCad)} employer costs) ·{" "}
          {formatCadWhole(calculated.totalNexusCostsCad)}/mo sample subscription · Hypothetical demo data.
        </p>
      </div>
    </div>
  )
}
