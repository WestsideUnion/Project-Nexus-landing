"use client"

import React from "react"
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
} from "lucide-react"
import { Tag } from "@/components/shared-ui"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"

const SAVE_MORE_POINTS = [
  "Automate routine administrative tasks.",
  "Reduce repetitive follow-ups.",
  "Improve daily coordination.",
] as const

const EARN_MORE_POINTS = [
  "Respond to inquiries faster.",
  "Keep sales opportunities moving.",
  "Support growth without proportionally increasing administrative workload.",
] as const

const WORKFLOW_NODES = [
  {
    step: "01",
    label: "Customer inquiry",
    sub: "Message or call arrives during busy hours",
    icon: MessageSquare,
    accent: "bg-nx-alt border-black/8 text-nx-ink",
    iconWrap: "bg-white border-black/8 text-nx-accent",
  },
  {
    step: "02",
    label: "Nexus handles an authorized follow-up",
    sub: "Prepares reply or queues sensitive step for 1-tap approval",
    icon: ShieldCheck,
    accent: "bg-nx-accent-soft/75 border-nx-accent/25 text-nx-ink",
    iconWrap: "bg-nx-accent border-nx-accent text-nx-accent-text",
  },
  {
    step: "03",
    label: "Opportunity tracked",
    sub: "Logged in your daily summary so nothing slips through",
    icon: CheckCircle2,
    accent: "bg-emerald-50/75 border-emerald-200/80 text-nx-ink",
    iconWrap: "bg-emerald-700 border-emerald-700 text-white",
  },
] as const

export function NexusValueImpactSection() {
  return (
    <section
      id="value-impact"
      className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-nx-alt scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-3">
              <PixelIcon type="pricing" size={34} />
              <Tag>BUSINESS IMPACT</Tag>
            </div>
            <RevealText className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-nx-ink">
              {"Less busywork. More business."}
            </RevealText>
            <p className="text-sm sm:text-base text-black/65 leading-relaxed">
              Reduce repetitive work, capture more opportunities, and create room for your business
              to grow.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
            <a
              href="#business-impact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-nx-accent text-nx-accent-text text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-nx-accent-hover transition-colors shadow-sm"
            >
              <span>Estimate Your Business Impact</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="#industries"
              className="text-xs font-medium text-black/65 hover:text-nx-ink underline underline-offset-4 px-1 py-1.5 transition-colors"
            >
              See industry use cases →
            </a>
          </div>
        </div>

        {/* Two Side-by-Side Benefit Areas: SAVE MORE & EARN MORE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Save More */}
          <div className="rounded-2xl bg-white border border-black/7 p-6 sm:p-7 shadow-2xs space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-nx-accent" aria-hidden="true" />
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] font-semibold text-nx-ink">
                SAVE MORE
              </span>
            </div>

            <ul className="space-y-2.5">
              {SAVE_MORE_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-black/75 leading-snug"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-nx-accent mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Earn More */}
          <div className="rounded-2xl bg-white border border-black/7 p-6 sm:p-7 shadow-2xs space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shrink-0">
                <TrendingUp className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] font-semibold text-nx-ink">
                EARN MORE
              </span>
            </div>

            <ul className="space-y-2.5">
              {EARN_MORE_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-black/75 leading-snug"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Single Compact Visual Opportunity Workflow */}
        <div className="rounded-3xl bg-white border border-black/8 p-5 sm:p-7 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-black/50 font-medium">
              ILLUSTRATIVE OPPORTUNITY WORKFLOW
            </span>
            <span className="text-[11px] text-black/50">
              Configured per business &amp; approval rules
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-stretch">
            {WORKFLOW_NODES.map((node, i) => {
              const Icon = node.icon
              return (
                <div
                  key={node.step}
                  className={`relative rounded-2xl border p-4 sm:p-5 flex items-start gap-3.5 ${node.accent}`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${node.iconWrap}`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="text-[10px] font-mono text-black/45">{node.step}</div>
                    <h3 className="text-sm font-medium text-nx-ink leading-snug">{node.label}</h3>
                    <p className="text-xs text-black/62 leading-relaxed">{node.sub}</p>
                  </div>

                  {i < WORKFLOW_NODES.length - 1 && (
                    <div
                      className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-black/10 items-center justify-center shadow-2xs"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-3 h-3 text-black/50" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <p className="text-[11px] text-black/50 leading-relaxed pt-1">
            Recovered time reflects working capacity you can reinvest in customers and growth—not
            guaranteed cash savings or revenue.
          </p>
        </div>
      </div>
    </section>
  )
}
