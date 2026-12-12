"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

interface CompetitorProduct {
  id: "dots" | "duet" | "grok" | "muse" | "nexus"
  name: string
  vendor: string
  logoSrc: string
  logoAlt: string
  href: string
  external: boolean
  featured?: boolean
}

const PRODUCTS: CompetitorProduct[] = [
  {
    id: "dots",
    name: "OpenAI Dots",
    vendor: "OpenAI",
    logoSrc: "/logos/openai.svg",
    logoAlt: "OpenAI official logo",
    href: "https://chatgpt.com/dots",
    external: true,
  },
  {
    id: "duet",
    name: "Claude Duet",
    vendor: "Anthropic",
    logoSrc: "/logos/claude.svg",
    logoAlt: "Claude official logo",
    href: "https://claude.com",
    external: true,
  },
  {
    id: "grok",
    name: "Grok Bot",
    vendor: "xAI",
    logoSrc: "/logos/grok.svg",
    logoAlt: "Grok official logo",
    href: "https://grok.com",
    external: true,
  },
  {
    id: "muse",
    name: "Meta Muse",
    vendor: "Meta",
    logoSrc: "/logos/meta.svg",
    logoAlt: "Meta official logo",
    href: "https://meta.ai",
    external: true,
  },
  {
    id: "nexus",
    name: "Nexus",
    vendor: "Westside Union",
    logoSrc: "/nexus-logo.svg",
    logoAlt: "Nexus official logo",
    href: "/pricing",
    external: false,
    featured: true,
  },
]

interface ComparisonRow {
  dimension: string
  values: Record<CompetitorProduct["id"], string>
  nexusBadge?: { label: string; tone: "available" | "planned" }
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: "Primary focus",
    values: {
      dots: "Proactive personal & business assistants within ChatGPT",
      duet: "Proactive work assistance for professionals & small teams",
      grok: "Autonomous multi-bot teammates for individuals, teams & ops",
      muse: "Personal & small-business AI agent in a secure cloud VM",
      nexus: "Managed business AI ecosystem built around everyday operations",
    },
  },
  {
    dimension: "AI approach",
    values: {
      dots: "General-purpose assistant powered by OpenAI models",
      duet: "General-purpose work assistant powered by Claude models",
      grok: "Multi-bot autonomous agent system powered by Grok models",
      muse: "Autonomous agent powered by Meta Muse models",
      nexus: "Managed ecosystem combining Nexus Research AI (4B & 753B) with leading models",
    },
  },
  {
    dimension: "Industry knowledge",
    values: {
      dots: "User-uploaded files, workspace memory & general context",
      duet: "Project instructions, uploaded docs & workspace context",
      grok: "Custom bot instructions, files & live data feeds",
      muse: "User context & connected app data",
      nexus: "Nexus Industry Knowledge collections maintained & expanded for Edge & Enterprise",
    },
    nexusBadge: { label: "Available — Edge & Enterprise", tone: "available" },
  },
  {
    dimension: "External AI models",
    values: {
      dots: "OpenAI model family across ChatGPT tiers",
      duet: "Anthropic Claude model family",
      grok: "xAI Grok models across bot setups",
      muse: "Meta proprietary Muse models",
      nexus: "Nexus AI Orchestrator coordinates Nexus AI with approved external & optional BYO APIs",
    },
  },
  {
    dimension: "External agent collaboration",
    values: {
      dots: "Operates inside ChatGPT with app connectors & browser sessions",
      duet: "Operates inside Claude with workspace connectors",
      grok: "Multi-bot coordination inside Grok workspaces",
      muse: "App connectors & partner extensions inside Muse VM",
      nexus: "Designed to coordinate with supported external agents via authorized integrations",
    },
    nexusBadge: { label: "In development", tone: "planned" },
  },
  {
    dimension: "Staff permissions",
    values: {
      dots: "Individual plans; admin governance on ChatGPT Business & Enterprise",
      duet: "Individual Pro; team controls on Claude Team & Enterprise",
      grok: "Individual & team workspaces with bot hierarchies",
      muse: "Individual & small-business isolated VM accounts",
      nexus: "Owner-only on Cloud; customizable employee roles & approval rules on Edge & Enterprise",
    },
    nexusBadge: { label: "Planned · Edge & Enterprise", tone: "planned" },
  },
  {
    dimension: "On-site private data",
    values: {
      dots: "Cloud workspace storage; custom enterprise options vary",
      duet: "Cloud workspace storage; enterprise data options vary",
      grok: "Cloud deployment; private hosting depends on enterprise tier",
      muse: "Isolated cloud VM storage managed by Meta",
      nexus: "Optional on-site Nexus Private Data Library for local storage & retrieval",
    },
    nexusBadge: { label: "Optional · Edge & Enterprise", tone: "planned" },
  },
  {
    dimension: "Setup and management",
    values: {
      dots: "Self-serve via ChatGPT apps & workspace settings",
      duet: "Self-serve via Claude apps & Team console",
      grok: "Self-serve or team-configured cloud workspaces",
      muse: "Self-serve inside Meta AI & Muse VM",
      nexus: "Guided onboarding, workflow setup & ongoing care by Westside Union",
    },
  },
]

const COMPETITORS = PRODUCTS.filter((p) => !p.featured)
const NEXUS_PRODUCT = PRODUCTS.find((p) => p.featured)!

function BrandLogo({
  src,
  alt,
  size = 20,
}: {
  src: string
  alt: string
  size?: number
}) {
  return (
    <span className="w-8 h-8 rounded-lg bg-white border border-black/8 flex items-center justify-center shrink-0 p-1.5 shadow-2xs">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-contain"
      />
    </span>
  )
}

export function AiLandscapeComparison() {
  const [selectedCompetitorId, setSelectedCompetitorId] =
    useState<Exclude<CompetitorProduct["id"], "nexus">>("dots")

  const selectedCompetitor =
    COMPETITORS.find((c) => c.id === selectedCompetitorId) || COMPETITORS[0]

  return (
    <div className="space-y-4">
      {/* ── DESKTOP MATRIX (Matches PlanComparisonVisual visual system) ──── */}
      <div className="hidden lg:block overflow-x-auto rounded-2xl border border-black/7 bg-white shadow-2xs">
        <div className="min-w-[960px]">
          {/* Header Row */}
          <div className="grid grid-cols-6 border-b border-black/8 bg-nx-alt">
            <div className="p-4 text-[11px] font-mono uppercase tracking-widest text-black/55 flex items-end">
              Dimension
            </div>
            {PRODUCTS.map((product) => (
              <div
                key={product.id}
                className={`p-4 flex flex-col justify-between gap-2.5 ${
                  product.featured
                    ? "bg-emerald-50/50 text-emerald-950 border-l border-emerald-200/60"
                    : "border-l border-black/5"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <BrandLogo src={product.logoSrc} alt={product.logoAlt} />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-black/45 truncate">
                      {product.vendor}
                    </div>
                    <div
                      className={`text-xs font-semibold truncate ${
                        product.featured ? "text-emerald-950" : "text-nx-ink"
                      }`}
                    >
                      {product.name}
                    </div>
                  </div>
                </div>

                {product.external ? (
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-medium text-nx-accent hover:underline underline-offset-2 w-fit"
                  >
                    <span>Official site</span>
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
                  {product.featured && row.nexusBadge && (
                    <span
                      className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded-full border w-fit ${
                        row.nexusBadge.tone === "available"
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200/80 font-semibold"
                          : "bg-nx-accent-soft text-nx-accent border-nx-accent/20"
                      }`}
                    >
                      {row.nexusBadge.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── MOBILE & TABLET 2-PRODUCT SELECTOR ───────────────────────────── */}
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
              <span>{selectedCompetitor.name} site</span>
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
                  onClick={() =>
                    setSelectedCompetitorId(comp.id as Exclude<CompetitorProduct["id"], "nexus">)
                  }
                  className={`px-3 py-2 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    active
                      ? "bg-nx-accent text-nx-accent-text font-medium shadow-2xs"
                      : "bg-white border border-black/8 text-black/75 hover:text-nx-ink"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={comp.logoSrc}
                    alt=""
                    aria-hidden="true"
                    width={14}
                    height={14}
                    className={`w-3.5 h-3.5 object-contain shrink-0 ${
                      active && (comp.id === "dots" || comp.id === "grok") ? "invert" : ""
                    }`}
                  />
                  <span className="truncate">{comp.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-black/7 bg-white shadow-2xs overflow-hidden">
          {/* 2-Column Header */}
          <div className="grid grid-cols-2 border-b border-black/8 bg-nx-alt text-xs">
            <div className="p-3.5 flex items-center gap-2.5">
              <BrandLogo src={selectedCompetitor.logoSrc} alt={selectedCompetitor.logoAlt} />
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-widest text-black/45 truncate">
                  {selectedCompetitor.vendor}
                </div>
                <div className="font-semibold text-nx-ink truncate">{selectedCompetitor.name}</div>
              </div>
            </div>
            <div className="p-3.5 bg-emerald-50/50 border-l border-emerald-200/60 flex items-center gap-2.5">
              <BrandLogo src={NEXUS_PRODUCT.logoSrc} alt={NEXUS_PRODUCT.logoAlt} />
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-800/70 truncate">
                  {NEXUS_PRODUCT.vendor}
                </div>
                <div className="font-semibold text-emerald-950 truncate">{NEXUS_PRODUCT.name}</div>
              </div>
            </div>
          </div>

          {/* Stacked Dimension Rows */}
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
                    {row.nexusBadge && (
                      <span
                        className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded-full border w-fit ${
                          row.nexusBadge.tone === "available"
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200/80 font-semibold"
                            : "bg-nx-accent-soft text-nx-accent border-nx-accent/20"
                        }`}
                      >
                        {row.nexusBadge.label}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FACTUAL DISCLOSURE & TRADEMARK NOTE ──────────────────────────── */}
      <p className="text-[11px] text-black/55 leading-relaxed px-1">
        This comparison summarizes each product&apos;s primary positioning based on official
        documentation and does not imply partnerships, endorsements, or that competing products lack
        enterprise features. All third-party trademarks and logos belong to their respective owners.
      </p>
    </div>
  )
}
