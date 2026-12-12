"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ADD_ON_CATEGORIES, AI_USAGE_RULES } from "@/lib/site-data"
import { useMarket } from "@/components/market-provider"
import {
  NexusCloudEmblem,
  NexusEdgeEmblem,
  NexusEnterpriseEmblem,
} from "@/components/nexus-visuals/nexus-package-emblems"

/* ───────────────────────── 1. Interactive Tier Architecture Showcase ───────────────────────── */

export function PricingTierArchitectureVisual() {
  const { regionalPricing } = useMarket()
  const [selectedId, setSelectedId] = useState<string>("edge")

  const tierVisualData = [
    {
      id: "cloud",
      name: "Nexus Cloud",
      badge: "Everyday Starting Point",
      price: `From ${regionalPricing.cloud.priceDisplay}/mo`,
      setup: "No mandatory setup fee",
      accent: "text-cyan-700",
      bgTint: "bg-cyan-50/70",
      borderTint: "border-cyan-200/70",
      barColor: "bg-cyan-600",
      capacityPct: 35,
      nodes: ["1 Owner Account", "Standard Onboarding", "Everyday Workflows", "Core Channels"],
      architectureLabel: "Managed Shared Cloud Environment",
      emblem: <NexusCloudEmblem className="w-11 h-11" />,
    },
    {
      id: "edge",
      name: "Nexus Edge",
      badge: "Dedicated Capacity",
      price: `${regionalPricing.edge.priceDisplay}/mo`,
      setup:
        regionalPricing.currency === "CAD"
          ? "CAD $1,499 one-time setup"
          : "US$1,199 one-time setup",
      accent: "text-emerald-700",
      bgTint: "bg-emerald-50/70",
      borderTint: "border-emerald-200/70",
      barColor: "bg-emerald-600",
      capacityPct: 75,
      nodes: ["Dedicated Instance", "Employee Access", "Role Permissions", "Priority Support"],
      architectureLabel: "Dedicated Managed Environment · Hosted by Westside Union",
      emblem: <NexusEdgeEmblem className="w-11 h-11" />,
    },
    {
      id: "enterprise",
      name: "Nexus Enterprise",
      badge: "Multi-Location & Custom",
      price: "Custom Quote",
      setup: "Scoped implementation",
      accent: "text-purple-700",
      bgTint: "bg-purple-50/70",
      borderTint: "border-purple-200/70",
      barColor: "bg-nx-accent",
      capacityPct: 100,
      nodes: ["Multi-Location Rollup", "Dept. & Site Policies", "Custom API & POS Sync", "Dedicated Account Team"],
      architectureLabel: "Custom Multi-Site Architecture · Managed by Westside Union",
      emblem: <NexusEnterpriseEmblem className="w-11 h-11" />,
    },
  ]

  const active = tierVisualData.find((t) => t.id === selectedId) || tierVisualData[1]

  return (
    <div className="rounded-2xl bg-nx-alt border border-black/7 p-5 sm:p-7 shadow-2xs space-y-6">
      {/* Top selector pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/6 pb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/45 block">
            Interactive Package Architecture
          </span>
          <p className="text-xs text-black/65 mt-0.5">
            Select a package tier to inspect how capacity, onboarding, and management scale.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-white border border-black/8 p-1 gap-1 self-start sm:self-auto shadow-2xs">
          {tierVisualData.map((t) => {
            const isSelected = t.id === selectedId
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedId(t.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${isSelected
                  ? "bg-nx-accent text-nx-accent-text font-medium shadow-2xs"
                  : "text-black/60 hover:text-black"
                  }`}
              >
                {t.name.replace("Nexus ", "")}
              </button>
            )
          })}
        </div>
      </div>

      {/* Visual Architecture Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left: Tier Identity & Capacity Meter (5 cols) */}
        <div className="lg:col-span-5 rounded-xl bg-white border border-black/7 p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {active.emblem}
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full ${active.bgTint} ${active.accent} border ${active.borderTint}`}>
                  {active.badge}
                </span>
                <h3 className="text-lg font-medium text-nx-ink mt-1">{active.name}</h3>
              </div>
            </div>
          </div>

          <div className="flex items-baseline justify-between pt-2 border-t border-black/5">
            <div>
              <div className="text-[10px] font-mono uppercase text-black/45">Subscription</div>
              <div className="text-xl font-light text-nx-ink">{active.price}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-mono uppercase text-black/45">Onboarding</div>
              <div className="text-xs font-medium text-black/75">{active.setup}</div>
            </div>
          </div>

          {/* Visual Capacity Bar */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[10px] font-mono text-black/55">
              <span>WORKLOAD &amp; CONCURRENCY CAPACITY</span>
              <span>{active.capacityPct}% Scale</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-black/6 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${active.barColor}`}
                style={{ width: `${active.capacityPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Visual Node Topology (7 cols) */}
        <div className="lg:col-span-7 rounded-xl bg-white border border-black/7 p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-black/45">
              {active.architectureLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Active
            </span>
          </div>

          {/* 4 Visual Architecture Blocks */}
          <div className="grid grid-cols-2 gap-2.5">
            {active.nodes.map((node, i) => (
              <div
                key={node}
                className="p-3 rounded-lg bg-nx-alt border border-black/6 flex items-center gap-2.5"
              >
                <span className="w-6 h-6 rounded-md bg-white border border-black/8 flex items-center justify-center text-[10px] font-mono text-black/60 shrink-0">
                  0{i + 1}
                </span>
                <span className="text-xs font-medium text-nx-ink leading-snug">{node}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-black/5 flex items-center justify-between text-[11px] text-black/55">
            <span>All infrastructure hosted, monitored &amp; maintained by Westside Union</span>
            <span className="font-mono text-[10px] uppercase text-black/40">
              {regionalPricing.currency}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────── 2. Visual Plan Comparison Matrix ───────────────────────── */

function Meter({ level, dark = false }: { level: number; dark?: boolean }) {
  return (
    <div className="flex gap-1" aria-label={`${level} of 4`}>
      {[1, 2, 3, 4].map((n) => (
        <span
          key={n}
          className={`h-2 w-5 sm:w-6 rounded-full ${n <= level ? (dark ? "bg-nx-accent" : "bg-emerald-600") : "bg-black/10"
            }`}
        />
      ))}
    </div>
  )
}

const CheckBadge = () => (
  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
    <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 7L5.5 10L11.5 4" />
    </svg>
  </span>
)

const DashBadge = () => <span className="text-black/25 font-mono text-xs">—</span>

const StatusPill = ({
  label,
  tone = "neutral",
}: {
  label: string
  tone?: "included" | "planned" | "muted" | "neutral"
}) => {
  const styles = {
    included: "bg-emerald-50 text-emerald-800 border-emerald-200/70 font-medium",
    planned: "bg-nx-accent-soft text-nx-accent border-nx-accent/25 font-medium",
    muted: "bg-black/3 text-black/45 border-black/8",
    neutral: "bg-nx-alt text-black/70 border-black/10",
  }[tone]

  return (
    <span className={`inline-block text-[11px] px-2.5 py-0.5 rounded-full border leading-snug ${styles}`}>
      {label}
    </span>
  )
}

export function PlanComparisonVisual() {
  const { regionalPricing } = useMarket()
  const edgeSetupDisplay =
    regionalPricing.currency === "CAD"
      ? "CAD $1,499 one-time"
      : "US$1,199 one-time"

  const rows: { label: string; cells: React.ReactNode[] }[] = [
    {
      label: "Owner AI access",
      cells: [
        <StatusPill key="c" label="Included" tone="included" />,
        <StatusPill key="e" label="Included" tone="included" />,
        <StatusPill key="n" label="Included" tone="included" />,
      ],
    },
    {
      label: "Employee AI accounts",
      cells: [
        <StatusPill key="c" label="Not included" tone="muted" />,
        <StatusPill key="e" label="Included" tone="planned" />,
        <StatusPill key="n" label="Included" tone="planned" />,
      ],
    },
    {
      label: "Owner-managed roles",
      cells: [
        <StatusPill key="c" label="Not included" tone="muted" />,
        <StatusPill key="e" label="Included" tone="planned" />,
        <StatusPill key="n" label="Included" tone="planned" />,
      ],
    },
    {
      label: "Individual tool permissions",
      cells: [
        <StatusPill key="c" label="Not included" tone="muted" />,
        <StatusPill key="e" label="Included" tone="planned" />,
        <StatusPill key="n" label="Included" tone="planned" />,
      ],
    },
    {
      label: "Custom employee approval policies",
      cells: [
        <StatusPill key="c" label="Not included" tone="muted" />,
        <StatusPill key="e" label="Included" tone="planned" />,
        <StatusPill key="n" label="Included" tone="planned" />,
      ],
    },
    {
      label: "Department/location-specific policies",
      cells: [
        <StatusPill key="c" label="Not included" tone="muted" />,
        <StatusPill key="e" label="Scope-dependent" tone="neutral" />,
        <StatusPill key="n" label="Advanced" tone="planned" />,
      ],
    },
    {
      label: "Nexus Industry Knowledge",
      cells: [
        <StatusPill key="c" label="Not included" tone="muted" />,
        <StatusPill key="e" label="Available" tone="included" />,
        <StatusPill key="n" label="Available (Governed)" tone="included" />,
      ],
    },
    {
      label: "Hybrid AI model flexibility",
      cells: [
        <StatusPill key="c" label="Managed selection" tone="neutral" />,
        <StatusPill key="e" label="Approved APIs" tone="included" />,
        <StatusPill key="n" label="Custom routing" tone="included" />,
      ],
    },
    {
      label: "Mandatory setup fee",
      cells: [
        <span key="c" className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/60">
          $0 (Included)
        </span>,
        <span key="e" className="text-xs font-mono text-nx-ink">{edgeSetupDisplay}</span>,
        <span key="n" className="text-xs font-mono text-black/70">Custom scope</span>,
      ],
    },
    {
      label: "Workload capacity",
      cells: [<Meter key="c" level={1} />, <Meter key="e" level={3} />, <Meter key="n" level={4} dark />],
    },
    {
      label: "Workflow customization",
      cells: [<Meter key="c" level={1} />, <Meter key="e" level={3} />, <Meter key="n" level={4} dark />],
    },
    {
      label: "Support & onboarding depth",
      cells: [<Meter key="c" level={2} />, <Meter key="e" level={3} />, <Meter key="n" level={4} dark />],
    },
    {
      label: "Multi-location rollup",
      cells: [
        <DashBadge key="c" />,
        <span key="e" className="text-[11px] font-mono text-black/65">Growing teams</span>,
        <CheckBadge key="n" />,
      ],
    },
    {
      label: "Hosted & managed by Westside Union",
      cells: [<CheckBadge key="c" />, <CheckBadge key="e" />, <CheckBadge key="n" />],
    },
    {
      label: "Private Data & Offline Work",
      cells: [
        <span key="c" className="text-[11px] text-black/70 leading-snug block">
          Secure managed online service
        </span>,
        <span key="e" className="text-[11px] text-black/75 leading-snug block">
          Hosted dedicated service; on-site / offline option separately assessed
        </span>,
        <span key="n" className="text-[11px] text-black/70 leading-snug block">
          Tailored private setup; offline options subject to agreed scope
        </span>,
      ],
    },
    {
      label: "Nexus Sense & Bot hardware (Closed Beta)",
      cells: [
        <DashBadge key="c" />,
        <span key="e" className="text-[11px] font-mono text-black/65">Eligible</span>,
        <span key="n" className="text-[11px] font-mono text-black/65">Eligible</span>,
      ],
    },
  ]

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-2xl border border-black/7 bg-white shadow-2xs">
        <div className="min-w-[620px]">
          <div className="grid grid-cols-4 border-b border-black/8 text-[11px] font-mono uppercase tracking-widest text-black/55 bg-nx-alt">
            <div className="p-4">Capability</div>
            <div className="p-4">Nexus Cloud</div>
            <div className="p-4 bg-emerald-50/50 text-emerald-950 font-semibold">Nexus Edge</div>
            <div className="p-4">Nexus Enterprise</div>
          </div>
          {rows.map((r) => (
            <div
              key={r.label}
              className="grid grid-cols-4 items-center border-b border-black/5 last:border-b-0"
            >
              <div className="p-4 text-xs font-medium text-nx-ink">{r.label}</div>
              {r.cells.map((c, i) => (
                <div key={i} className={`p-4 ${i === 1 ? "bg-emerald-50/25" : ""}`}>
                  {c}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="text-[11px] text-black/55 leading-relaxed px-1">
        <strong>Entitlements note:</strong> Nexus Industry Knowledge is available exclusively on Nexus Edge and Enterprise. Multi-user employee permissions and optional on-site Private Data Library configurations are exclusive to Edge and Enterprise. Nexus Cloud is a single business-owner account.
      </p>
      <p className="text-[11px] text-black/55 leading-relaxed px-1">
        With an eligible private on-site setup (separately assessed where supported), supported Nexus tasks can run within your business without relying on a continuous internet connection. Standard hosted plans operate online, and features requiring external services or cloud connections always need internet access.
      </p>
    </div>
  )
}

/* ───────────────────────── 3. Guided Onboarding Journey (SVG Illustrated) ───────────────────────── */

export function OnboardingJourney() {
  const steps = [
    {
      n: "01",
      t: "Share Your Workflow",
      sub: "15-min discovery call",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
      tint: "bg-amber-50 text-amber-800 border-amber-200/60",
    },
    {
      n: "02",
      t: "Guided Setup",
      sub: "$0 mandatory fee on Cloud",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      ),
      tint: "bg-emerald-50 text-emerald-800 border-emerald-200/60",
    },
    {
      n: "03",
      t: "Connect Channels",
      sub: "Authorize supported tools",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      ),
      tint: "bg-sky-50 text-sky-800 border-sky-200/60",
    },
    {
      n: "04",
      t: "Daily Briefings Live",
      sub: "Scale or adjust anytime",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
      tint: "bg-purple-50 text-purple-800 border-purple-200/60",
    },
  ]

  const after = [
    "Continue on Cloud (monthly or annual)",
    "Add assisted setup by quote",
    "Step up to Nexus Edge",
    "Adjust or cancel per terms",
  ]

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((s) => (
          <div
            key={s.n}
            className="rounded-2xl bg-white border border-black/7 p-5 flex flex-col justify-between gap-4 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${s.tint}`}>
                {s.icon}
              </div>
              <span className="font-mono text-[10px] tracking-widest text-black/40 uppercase">
                STEP {s.n}
              </span>
            </div>
            <div>
              <div className="text-sm font-medium text-nx-ink">{s.t}</div>
              <div className="text-xs text-black/55 mt-0.5">{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white border border-black/6 p-4 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10px] font-mono uppercase tracking-widest text-black/45">
          After Your First 30 Days
        </span>
        <div className="flex flex-wrap gap-2">
          {after.map((a) => (
            <span
              key={a}
              className="text-[11px] px-3 py-1 rounded-full bg-nx-alt border border-black/7 text-black/70"
            >
              {a}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────── 4. AI Usage Safeguard Meter ───────────────────────── */

export function UsageMeterVisual() {
  const stages = [
    {
      pct: "0–70%",
      title: "Included Monthly Credits",
      sub: "Covers routine inquiries, drafts & summaries",
      badge: "Included",
      tone: "bg-emerald-50 text-emerald-800 border-emerald-200/70",
    },
    {
      pct: "70%",
      title: "Proactive Heads-Up",
      sub: "Automatic notification when 70% is used",
      badge: "Alert",
      tone: "bg-amber-50 text-amber-800 border-amber-200/70",
    },
    {
      pct: "90%",
      title: "Early Warning",
      sub: "Clear warning so you can plan ahead",
      badge: "Warning",
      tone: "bg-orange-50 text-orange-800 border-orange-200/70",
    },
    {
      pct: "100%",
      title: "Safety Pause ($0 Overage)",
      sub: "Pauses new AI work — zero surprise charges",
      badge: "Protected",
      tone: "bg-black/5 text-nx-ink border-black/15",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Visual Gauge Card */}
      <div className="rounded-2xl bg-nx-alt border border-black/7 p-6 sm:p-7 space-y-6 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/45 block">
              Automatic Spend Guardrails
            </span>
            <p className="text-xs text-black/65 mt-0.5">
              Credits reset monthly. Nexus alerts you early and never bills automatic overages.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200/60">
            Zero Surprise Fees
          </span>
        </div>

        {/* Segmented Progress Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {stages.map((st) => (
            <div
              key={st.pct}
              className="rounded-xl bg-white border border-black/7 p-4 flex flex-col justify-between gap-2 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold text-nx-ink">{st.pct}</span>
                <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full border ${st.tone}`}>
                  {st.badge}
                </span>
              </div>
              <div>
                <div className="text-xs font-medium text-nx-ink">{st.title}</div>
                <div className="text-[11px] text-black/55 mt-0.5 leading-snug">{st.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prepaid Credit Packs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {AI_USAGE_RULES.usagePacks.map((p, i) => (
          <div
            key={p.priceCad}
            className="rounded-2xl bg-nx-alt border border-black/7 p-5 flex items-end justify-between shadow-2xs"
          >
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-black/45">
                Optional Top-Up · {["Starter", "Growth", "Expansion"][i]}
              </div>
              <div className="text-2xl font-light text-nx-ink mt-1">{p.priceDisplay}</div>
              <div className="text-[11px] text-black/55 mt-1">{p.desc}</div>
            </div>
            <div className="flex items-end gap-1 shrink-0" aria-hidden="true">
              {Array.from({ length: i + 1 }).map((_, k) => (
                <span
                  key={k}
                  className="w-2.5 rounded-xs bg-emerald-600"
                  style={{ height: 12 + (k + 1) * 7 }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <details className="rounded-2xl bg-nx-alt border border-black/7 px-5 py-3.5 group">
        <summary className="cursor-pointer text-xs font-medium text-nx-ink list-none flex items-center justify-between">
          <span>{AI_USAGE_RULES.customerOwnedProviderInfo.title}</span>
          <span className="text-black/40 group-open:rotate-45 transition-transform text-base">+</span>
        </summary>
        <p className="mt-3 text-xs text-black/60 leading-relaxed">
          {AI_USAGE_RULES.customerOwnedProviderInfo.description}
        </p>
      </details>
    </div>
  )
}

/* ───────────────────────── 5. Upgrade Path Strip ───────────────────────── */

export function UpgradePathVisual() {
  const { regionalPricing } = useMarket()
  const stops = [
    {
      name: "Nexus Cloud",
      price: `From ${regionalPricing.cloud.priceDisplay}/mo`,
      sub: "1 business-owner account, core workflows & $0 mandatory setup",
      emblem: <NexusCloudEmblem className="w-10 h-10" />,
      dots: 2,
    },
    {
      name: "Nexus Edge",
      price: `${regionalPricing.edge.priceDisplay}/mo`,
      sub: "Dedicated hosted capacity & planned multi-user team access",
      emblem: <NexusEdgeEmblem className="w-10 h-10" />,
      dots: 4,
      featured: true,
    },
    {
      name: "Nexus Enterprise",
      price: "Custom Quote",
      sub: "Multi-location scope & planned department/site governance",
      emblem: <NexusEnterpriseEmblem className="w-10 h-10" />,
      dots: 5,
    },
  ]

  return (
    <div className="rounded-2xl border border-black/7 bg-white p-6 sm:p-7 shadow-2xs space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stops.map((s) => (
          <div
            key={s.name}
            className={`rounded-xl border p-5 flex flex-col justify-between gap-4 ${s.featured
              ? "bg-nx-accent-soft text-nx-ink border-nx-accent/35 shadow-xs"
              : "bg-nx-alt text-nx-ink border-black/6"
              }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className={`font-pixel text-[11px] tracking-widest ${s.featured ? "text-nx-accent font-semibold" : "text-black/50"}`}>
                  {s.name.toUpperCase()}
                </div>
                <div className="mt-1 text-xl font-light">{s.price}</div>
              </div>
              {s.emblem}
            </div>

            <p className={`text-xs leading-relaxed ${s.featured ? "text-black/75" : "text-black/60"}`}>
              {s.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-black/6 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[11px] font-mono uppercase tracking-widest text-black/45">
          Hosted &amp; managed by Westside Union · Upgrade anytime as workflows expand
        </span>
        <Link
          href="/nexus-edge"
          className="text-xs font-medium underline underline-offset-2 text-nx-ink hover:opacity-75"
        >
          Explore Nexus Edge →
        </Link>
      </div>
    </div>
  )
}

/* ───────────────────────── 6. Add-ons Visual Showcase (Editorial Images) ───────────────────────── */

const ADDON_VISUAL_CARDS = [
  {
    category: "Nexus Sense",
    badge: "Closed Beta",
    subtitle: "Intelligent Sensing",
    description:
      "Connected sensing devices that bring physical-space context into your authorized Nexus workflows.",
    img: "/images/addon-connections.jpg",
    href: "/nexus-sense",
    cta: "Discover Nexus Sense",
    tags: ["Space Awareness", "Workflow Alerts", "Edge & Enterprise"],
  },
  {
    category: "Nexus Bot",
    badge: "Closed Beta",
    subtitle: "Physical AI & Robotics",
    description:
      "Developing robotics units exploring practical, approachable roles for AI-enabled assistance in everyday business.",
    img: "/images/nexus-bot-prototype.jpg",
    href: "/nexus-bot",
    cta: "Discover Nexus Bot",
    tags: ["Physical Assistance", "Guided Operations", "Lease or Purchase"],
  },
] as const

export function AddOnsVisual() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {ADDON_VISUAL_CARDS.map((card) => (
        <Link
          key={card.category}
          href={card.href}
          className="group rounded-2xl bg-nx-alt border border-black/7 overflow-hidden flex flex-col justify-between shadow-2xs hover:border-black/20 transition-all"
        >
          {/* Editorial Image Header */}
          <div className="relative h-56 overflow-hidden bg-black/5">
            <img
              src={card.img}
              alt={card.category}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(17,17,17,0.6) 0%, transparent 55%)",
              }}
            />
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-50/95 backdrop-blur-xs text-amber-800 border border-amber-200/80 shadow-2xs">
              {card.badge}
            </span>
            <span className="absolute bottom-3 left-4 text-[10px] font-mono uppercase tracking-widest text-white/90">
              {card.subtitle}
            </span>
          </div>

          {/* Scannable Body */}
          <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-medium text-nx-ink">{card.category}</h3>
                <span className="text-xs font-medium text-nx-ink/70 group-hover:text-nx-ink transition-colors">
                  {card.cta} →
                </span>
              </div>
              <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                {card.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {card.tags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white border border-black/6 text-black/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
