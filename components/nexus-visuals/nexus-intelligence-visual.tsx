"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { Workflow, BookOpen, Cpu, ArrowRight } from "lucide-react"
import { Tag } from "@/components/shared-ui"
import { PixelIcon } from "@/components/pixel-icon"

const PILLARS = [
  {
    id: "workflows",
    label: "Business Workflows",
    badge: "Available Today",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200/70",
    icon: Workflow,
    summary:
      "Daily operations, connected business software, messaging channels, and owner-controlled approvals configured around how your company works.",
    items: ["Connected business apps", "Approval-first guardrails", "Managed setup & care"],
  },
  {
    id: "knowledge",
    label: "Industry Knowledge",
    badge: "In Development · Edge & Enterprise",
    badgeClass: "bg-nx-accent-soft text-nx-accent border-nx-accent/25",
    icon: BookOpen,
    summary:
      "An upcoming Nexus Knowledge Library of source-backed, jurisdiction-aware reference collections alongside our industry-model development initiative.",
    items: ["Jurisdiction-scoped references", "Citations & update dates", "Clear professional boundaries"],
  },
  {
    id: "models",
    label: "AI Model Options",
    badge: "Hybrid AI Architecture",
    badgeClass: "bg-nx-alt text-black/70 border-black/10",
    icon: Cpu,
    summary:
      "Model-flexible design built to combine supported Nexus intelligence with approved external AI model APIs—such as OpenAI, Anthropic, Google, and xAI—where supported.",
    items: ["Right model for the task", "Authorized API connections", "No single-vendor lock-in"],
  },
] as const

export function NexusIntelligenceVisual() {
  return (
    <div id="nexus-intelligence" className="space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto flex flex-col items-center">
        <PixelIcon type="agents" size={38} />
        <div className="mt-4">
          <Tag>NEXUS INTELLIGENCE &amp; HYBRID AI</Tag>
        </div>
        <h2
          className="mt-4 text-3xl sm:text-4xl font-light text-nx-ink tracking-tight leading-[1.1] text-balance"
          style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
        >
          Business intelligence, without the one-model limitation.
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-black/65 max-w-2xl leading-relaxed">
          Nexus brings together your business workflows, connected systems, and an evolving
          portfolio of industry-focused intelligence—with flexibility to use approved external AI
          models.
        </p>
      </div>

      {/* Center Hub + 3 Surrounding Groups */}
      <div className="rounded-3xl bg-white border border-black/8 p-5 sm:p-8 shadow-xs space-y-6">
        {/* Center Nexus Core */}
        <div className="rounded-2xl bg-nx-alt border border-nx-accent/20 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white border border-black/8 flex items-center justify-center shrink-0 shadow-2xs">
              <Image
                src="/nexus-logo.svg"
                alt="Nexus"
                width={30}
                height={30}
                className="object-contain"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm sm:text-base font-medium text-nx-ink">
                  Nexus Managed Business Ecosystem
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-nx-accent-soft text-nx-accent border border-nx-accent/20 font-medium">
                  Model-Flexible
                </span>
              </div>
              <p className="text-xs text-black/60 mt-0.5 leading-relaxed">
                One business ecosystem. The flexibility to use the right intelligence for the task.
              </p>
            </div>
          </div>

          <Link
            href="/faq#ai-comparison"
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-black/12 text-xs font-medium text-nx-ink hover:border-black/30 transition-colors"
          >
            <span>Compare AI Products</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* 3 Surrounding Groups */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.id}
                className="rounded-2xl bg-nx-alt/80 border border-black/7 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-xl bg-white border border-black/8 flex items-center justify-center shadow-2xs shrink-0">
                      <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                    </div>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${pillar.badgeClass} font-medium`}
                    >
                      {pillar.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-medium text-nx-ink">
                      {pillar.label}
                    </h3>
                    <p className="text-xs text-black/65 leading-relaxed mt-1">
                      {pillar.summary}
                    </p>
                  </div>
                </div>

                <ul className="space-y-1.5 pt-3 border-t border-black/6">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[11px] text-black/75">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-nx-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Clear accuracy footnote */}
        <p className="text-[11px] text-black/50 leading-relaxed pt-1 border-t border-black/6">
          External model availability depends on provider API terms, plan entitlements, and
          confirmed integrations. Consumer AI subscriptions (such as personal ChatGPT, Claude,
          Gemini, or Grok plans) do not automatically include API access through Nexus, and direct
          connections to third-party autonomous agents depend on authorized integration support.
        </p>
      </div>
    </div>
  )
}
