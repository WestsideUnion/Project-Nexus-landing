"use client"

import React from "react"
import Link from "next/link"
import { Layers, Cpu, Bot, ArrowRight } from "lucide-react"
import { BentoCard, Tag } from "@/components/shared-ui"
import { RevealText } from "@/components/reveal-text"
import { PixelIcon } from "@/components/pixel-icon"

export function NexusEcosystemSection() {
  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
  }

  return (
    <section
      id="ecosystem"
      className="py-24 sm:py-28 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-nx-alt"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-5">
            <PixelIcon type="platform" size={36} />
            <Tag>THE NEXUS ECOSYSTEM</Tag>
          </div>
          <RevealText className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-nx-ink text-balance mb-4">
            {"Beyond Software. Into the Physical World."}
          </RevealText>
          <p className="text-sm sm:text-base text-black/68 leading-relaxed max-w-2xl mx-auto">
            Nexus is building a connected ecosystem where business intelligence, intelligent sensing, and robotics can work together to make everyday operations simpler.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" onMouseMove={handleMouse}>
          {/* 1. Nexus Platform (Available Now) */}
          <BentoCard className="p-7 flex flex-col justify-between bg-white border-black/12 shadow-xs" delay={0}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-medium">
                  Available Now
                </span>
              </div>

              <div className="font-pixel text-[11px] tracking-widest text-black/50 uppercase mb-1">
                NEXUS PLATFORM
              </div>
              <h3 className="text-xl font-medium text-nx-ink mb-2">Managed AI for Business</h3>
              <p className="text-xs sm:text-sm text-black/65 leading-relaxed mb-5">
                Our currently available managed software service family—offering Cloud, Edge, and Enterprise plans tailored to your business workflows, calls, and daily operations.
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {["Nexus Cloud", "Nexus Edge", "Nexus Enterprise"].map((plan) => (
                  <span
                    key={plan}
                    className="px-2.5 py-1 rounded-lg text-[11px] bg-nx-alt border border-black/6 text-black/75 font-medium"
                  >
                    {plan}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-nx-accent text-nx-accent-text text-[11px] font-medium tracking-widest uppercase hover:bg-nx-accent-hover transition-colors shadow-xs"
            >
              <span>Explore Nexus Platform</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </BentoCard>

          {/* 2. Nexus Sense (Coming Soon) */}
          <BentoCard className="p-7 flex flex-col justify-between bg-white" delay={80}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200/70 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-sky-700" aria-hidden="true" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200/80 font-medium">
                  Closed Beta — Applications Open
                </span>
              </div>

              <div className="font-pixel text-[11px] tracking-widest text-black/50 uppercase mb-1">
                NEXUS SENSE
              </div>
              <h3 className="text-xl font-medium text-nx-ink mb-2">Intelligence Beyond the Screen</h3>
              <p className="text-xs sm:text-sm text-black/65 leading-relaxed mb-5">
                A developing family of intelligent sensing technologies intended to connect information from physical environments with authorized Nexus business workflows.
              </p>

              <p className="text-[11px] text-black/50 leading-relaxed mb-6">
                Closed Beta — Applications Open. Planned lease &amp; purchase options paired with Nexus Edge or Enterprise.
              </p>
            </div>

            <Link
              href="/nexus-sense"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border border-black/15 text-nx-ink text-[11px] font-medium tracking-widest uppercase hover:border-black/35 hover:bg-nx-alt transition-all"
            >
              <span>Discover Nexus Sense</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </BentoCard>

          {/* 3. Nexus Bot (Coming Soon) */}
          <BentoCard className="p-7 flex flex-col justify-between bg-white" delay={160}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200/70 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-purple-700" aria-hidden="true" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200/80 font-medium">
                  Closed Beta — Applications Open
                </span>
              </div>

              <div className="font-pixel text-[11px] tracking-widest text-black/50 uppercase mb-1">
                NEXUS BOT
              </div>
              <h3 className="text-xl font-medium text-nx-ink mb-2">Intelligence in Motion</h3>
              <p className="text-xs sm:text-sm text-black/65 leading-relaxed mb-5">
                Our developing robotics product family exploring practical, approachable applications of physical AI for real-world business environments.
              </p>

              <p className="text-[11px] text-black/50 leading-relaxed mb-6">
                Closed Beta — Applications Open. Experimental R&amp;D; planned lease &amp; purchase options with Edge or Enterprise.
              </p>
            </div>

            <Link
              href="/nexus-bot"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border border-black/15 text-nx-ink text-[11px] font-medium tracking-widest uppercase hover:border-black/35 hover:bg-nx-alt transition-all"
            >
              <span>Discover Nexus Bot</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}
