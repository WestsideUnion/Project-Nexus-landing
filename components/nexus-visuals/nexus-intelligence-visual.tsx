"use client"

import React from "react"
import Link from "next/link"
import { Sparkles, BookOpen, Cpu, ArrowRight } from "lucide-react"
import { Tag } from "@/components/shared-ui"
import { PixelIcon } from "@/components/pixel-icon"

const VISUAL_LABELS = [
  { label: "Nexus Research AI", icon: Sparkles },
  { label: "Industry & Private Knowledge", icon: BookOpen },
  { label: "Flexible AI Models", icon: Cpu },
] as const

export function NexusIntelligenceVisual() {
  return (
    <div
      id="nexus-intelligence"
      className="max-w-4xl mx-auto rounded-3xl bg-white border border-black/8 p-8 sm:p-12 shadow-xs text-center flex flex-col items-center space-y-6"
    >
      <div className="flex flex-col items-center space-y-3">
        <PixelIcon type="agents" size={36} />
        <Tag>NEXUS INTELLIGENCE</Tag>
        <h2
          className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight leading-[1.1] text-balance"
          style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
        >
          Our intelligence. Your knowledge. The world&apos;s leading AI.
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-black/65 max-w-2xl leading-relaxed font-light">
          Nexus combines its own AI, ready-to-use industry knowledge, and the flexibility to work
          with leading AI models and supported external agents—all within one managed business
          ecosystem.
        </p>
      </div>

      {/* Three short visual labels */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        {VISUAL_LABELS.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.label}
              className="px-4 py-3.5 rounded-2xl bg-nx-alt border border-black/6 flex items-center justify-center gap-2.5"
            >
              <div className="w-7 h-7 rounded-lg bg-white border border-black/8 flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5 text-nx-accent" aria-hidden="true" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-nx-ink">{item.label}</span>
            </div>
          )
        })}
      </div>

      {/* Single prominent CTA */}
      <div className="pt-1">
        <Link
          href="/solutions/nexus-intelligence"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-nx-accent text-nx-accent-text text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-nx-accent-hover transition-colors shadow-sm"
        >
          <span>Explore Nexus Intelligence</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
