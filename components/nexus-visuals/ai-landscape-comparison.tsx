"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

interface CompetitorProduct {
  id: "dots" | "duet" | "grok" | "muse" | "nexus"
  name: string
  vendor: string
  href: string
  external: boolean
  featured?: boolean
}

const PRODUCTS: CompetitorProduct[] = [
  {
    id: "dots",
    name: "OpenAI Dots",
    vendor: "OpenAI",
    href: "https://chatgpt.com/dots",
    external: true,
  },
  {
    id: "duet",
    name: "Claude Duet",
    vendor: "Anthropic",
    href: "https://claude.com",
    external: true,
  },
  {
    id: "grok",
    name: "Grok Bot",
    vendor: "xAI",
    href: "https://grok.com",
    external: true,
  },
  {
    id: "muse",
    name: "Meta Muse",
    vendor: "Meta",
    href: "https://meta.ai",
    external: true,
  },
  {
    id: "nexus",
    name: "Nexus",
    vendor: "Westside Union",
    href: "/pricing",
    external: false,
    featured: true,
  },
]

interface ComparisonRow {
  dimension: string
  values: Record<CompetitorProduct["id"], string>
  nexusNote?: string
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: "Primary audience & product focus",
    values: {
      dots: "Proactive assistants for ongoing personal and business work in ChatGPT",
      duet: "Proactive work assistance for professionals and small-business teams",
      grok: "Multi-bot autonomous teammates for individuals, teams, and enterprise workflows",
      muse: "Personal and small-business AI agent running in a dedicated secure cloud VM",
      nexus: "Managed business AI ecosystem built around everyday company operations",
    },
  },
  {
    dimension: "Setup & management approach",
    values: {
      dots: "Self-serve configuration inside ChatGPT apps and workspace settings",
      duet: "Self-serve setup via Claude desktop, mobile, and Team workspaces",
      grok: "Self-serve or team-configured multi-bot cloud workspaces",
      muse: "Self-serve setup through Meta AI and Muse VM environment",
      nexus: "Guided onboarding, workflow setup, and ongoing management by Westside Union",
    },
  },
  {
    dimension: "AI model & provider approach",
    values: {
      dots: "OpenAI model family integrated across ChatGPT tiers",
      duet: "Anthropic Claude model family across Pro, Team, and Enterprise tiers",
      grok: "xAI Grok models across single and multi-bot setups",
      muse: "Meta proprietary Muse model architecture",
      nexus: "Nexus Research AI Model plus Nexus AI Orchestrator for approved external APIs & owner-connected APIs",
    },
    nexusNote: "Provider routing & BYO API subject to verified plan configuration",
  },
  {
    dimension: "Industry-specialized knowledge",
    values: {
      dots: "User-uploaded files, workspace memory, and connected web/app context",
      duet: "Project instructions, uploaded documents, and workspace context",
      grok: "Custom bot rules, connected workspace files, and live data feeds",
      muse: "User context and connected application data inside isolated sessions",
      nexus: "Dedicated Nexus Knowledge Library for operational & regulatory references",
    },
    nexusNote: "Planned premium capability · Edge & Enterprise",
  },
  {
    dimension: "Organization & employee access",
    values: {
      dots: "Individual plans; admin governance on ChatGPT Business & Enterprise",
      duet: "Individual Pro plans; team admin controls on Claude Team & Enterprise",
      grok: "Individual and team workspaces with multi-bot hierarchies",
      muse: "Individual and small-business accounts with isolated VM sessions",
      nexus: "Owner-only on Cloud; customizable employee roles & approval policies on Edge & Enterprise",
    },
    nexusNote: "Team permissions planned · Edge & Enterprise",
  },
  {
    dimension: "Connected business applications",
    values: {
      dots: "Built-in productivity connectors and persistent browser sessions",
      duet: "Workspace connectors (Google Workspace, Slack, calendars, docs)",
      grok: "App connectors, developer/ops tooling, and persistent web sessions",
      muse: "Workspace connectors and partner creative/productivity extensions",
      nexus: "Managed POS, CRM, booking, accounting, and messaging integrations behind Nexus permission controls",
    },
  },
]

const COMPETITORS = PRODUCTS.filter((p) => !p.featured)
const NEXUS_PRODUCT = PRODUCTS.find((p) => p.featured)!

export function AiLandscapeComparison() {
  const [selectedCompetitorId, setSelectedCompetitorId] =
    useState<Exclude<CompetitorProduct["id"], "nexus">>("dots")

  const selectedCompetitor =
    COMPETITORS.find((c) => c.id === selectedCompetitorId) || COMPETITORS[0]

  return (
    <div className="space-y-4">
      {/* ── DESKTOP MATRIX (Matches PlanComparisonVisual styling) ─────────── */}
      <div className="hidden lg:block overflow-x-auto rounded-2xl border border-black/7 bg-white shadow-2xs">
        <div className="min-w-[920px]">
          {/* Header Row */}
          <div className="grid grid-cols-6 border-b border-black/8 bg-nx-alt">
            <div className="p-4 text-[11px] font-mono uppercase tracking-widest text-black/55 flex items-end">
              Dimension
            </div>
            {PRODUCTS.map((product) => (
              <div
                key={product.id}
                className={`p-4 flex flex-col justify-between gap-1.5 ${
                  product.featured
                    ? "bg-emerald-50/50 text-emerald-950 border-l border-emerald-200/60"
                    : "border-l border-black/5"
                }`}
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-black/45">
                    {product.vendor}
                  </div>
                  <div
                    className={`text-xs font-semibold mt-0.5 ${
                      product.featured ? "text-emerald-950" : "text-nx-ink"
                    }`}
                  >
                    {product.name}
                  </div>
                </div>
                {product.external ? (
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-medium text-nx-accent hover:underline underline-offset-2 w-fit"
                  >
                    <span>Official docs</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={product.href}
                    className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-800 hover:underline underline-offset-2 w-fit"
                  >
                    <span>View plans →</span>
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Data Rows */}
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.dimension}
              className="grid grid-cols-6 border-b border-black/5 last:border-b-0 items-stretch"
            >
              <div className="p-4 text-xs font-medium text-nx-ink flex items-start">
                {row.dimension}
              </div>
              {PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className={`p-4 text-[11px] leading-relaxed flex flex-col justify-between gap-2 ${
                    product.featured
                      ? "bg-emerald-50/25 text-nx-ink border-l border-emerald-200/50"
                      : "text-black/68 border-l border-black/5"
                  }`}
                >
                  <span>{row.values[product.id]}</span>
                  {product.featured && row.nexusNote && (
                    <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-nx-accent-soft text-nx-accent border border-nx-accent/20 w-fit">
                      {row.nexusNote}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── MOBILE & TABLET 2-PRODUCT SELECTOR (Clean, Readable Side-by-Side) */}
      <div className="lg:hidden space-y-4">
        <div className="rounded-2xl bg-nx-alt border border-black/7 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-black/50">
              Compare Nexus With
            </span>
            <a
              href={selectedCompetitor.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-nx-accent hover:underline underline-offset-2"
            >
              <span>{selectedCompetitor.name} docs</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-1.5"
            role="tablist"
            aria-label="Select AI product to compare with Nexus"
          >
            {COMPETITORS.map((comp) => {
              const active = comp.id === selectedCompetitorId
              return (
                <button
                  key={comp.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCompetitorId(comp.id as Exclude<CompetitorProduct["id"], "nexus">)}
                  className={`px-3 py-2 rounded-xl text-xs transition-all cursor-pointer text-center ${
                    active
                      ? "bg-nx-accent text-nx-accent-text font-medium shadow-2xs"
                      : "bg-white border border-black/8 text-black/70 hover:text-nx-ink"
                  }`}
                >
                  {comp.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-black/7 bg-white shadow-2xs overflow-hidden">
          {/* 2-Column Header */}
          <div className="grid grid-cols-2 border-b border-black/8 bg-nx-alt text-xs">
            <div className="p-3.5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-black/45">
                {selectedCompetitor.vendor}
              </div>
              <div className="font-semibold text-nx-ink mt-0.5">{selectedCompetitor.name}</div>
            </div>
            <div className="p-3.5 bg-emerald-50/50 border-l border-emerald-200/60">
              <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-800/70">
                {NEXUS_PRODUCT.vendor}
              </div>
              <div className="font-semibold text-emerald-950 mt-0.5">{NEXUS_PRODUCT.name}</div>
            </div>
          </div>

          {/* Stacked Dimension Cards */}
          <div className="divide-y divide-black/6">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.dimension}>
                <div className="px-3.5 py-2 bg-nx-alt/60 text-[10px] font-mono uppercase tracking-wider text-black/55 font-medium border-b border-black/5">
                  {row.dimension}
                </div>
                <div className="grid grid-cols-2">
                  <div className="p-3.5 text-xs text-black/70 leading-relaxed">
                    {row.values[selectedCompetitor.id]}
                  </div>
                  <div className="p-3.5 bg-emerald-50/25 border-l border-emerald-200/50 text-xs text-nx-ink leading-relaxed flex flex-col justify-between gap-2">
                    <span>{row.values.nexus}</span>
                    {row.nexusNote && (
                      <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-nx-accent-soft text-nx-accent border border-nx-accent/20 w-fit">
                        {row.nexusNote}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FACTUAL DISCLOSURE & OFFICIAL LINKS ───────────────────────────── */}
      <p className="text-[11px] text-black/55 leading-relaxed px-1">
        This comparison summarizes each product&apos;s primary approach based on publicly available
        official documentation and is intended to help businesses choose an appropriate fit—not to
        suggest that other products lack business features, connectors, or team tiers. Product
        capabilities change rapidly; review each provider&apos;s official site for current terms and
        features.
      </p>
    </div>
  )
}
