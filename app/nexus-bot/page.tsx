"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Bot, FlaskConical, MessageSquare, Compass, Layers, ShieldCheck, ArrowRight } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { RevealText } from "@/components/reveal-text"
import { BentoCard, Tag, BackToTop } from "@/components/shared-ui"
import { EarlyAccessForm, ParticipationInterestOption } from "@/components/early-access-form"
import {
  ClosedBetaSection,
  LeaseAndPurchaseSection,
  PartnerProgramSection,
  PhysicalAiFaqSection,
} from "@/components/nexus-visuals/physical-ai-sections"
import { NEXUS_BOT_FAQS, PHYSICAL_AI_STATUS } from "@/lib/physical-ai-program"

const RESEARCH_DIRECTIONS = [
  {
    title: "Customer interaction support",
    desc: "Exploring how a physical presence could assist with basic visitor greetings, directional help, or guided check-in experiences.",
    icon: MessageSquare,
    tone: "text-purple-700 bg-purple-50 border-purple-200/70",
  },
  {
    title: "On-site sensing & awareness",
    desc: "Investigating how mobile or stationary physical devices might complement ambient sensing to give owners clearer context.",
    icon: Compass,
    tone: "text-sky-700 bg-sky-50 border-sky-200/70",
  },
  {
    title: "Operational assistance",
    desc: "Researching practical, bounded ways physical AI could support staff routines—distinct from fully autonomous physical claims.",
    icon: Bot,
    tone: "text-emerald-700 bg-emerald-50 border-emerald-200/70",
  },
]

export default function NexusBotPage() {
  const [selectedParticipation, setSelectedParticipation] =
    useState<ParticipationInterestOption>("Closed Beta")

  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      <MobileNav />

      {/* ── 1. PRODUCT HERO & CLOSED BETA STATUS ────────────────────────────── */}
      <section className="pt-36 pb-20 px-6 md:px-12 lg:px-20 border-b border-black/6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Tag>NEXUS BOT</Tag>
            <span className="px-3 py-1 rounded-full text-[10px] tracking-widest bg-amber-50 text-amber-800 border border-amber-200/80 font-mono uppercase font-medium">
              {PHYSICAL_AI_STATUS.badgeLabel}
            </span>
          </div>

          <RevealText className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-nx-ink leading-[1.08]">
            {"Exploring Physical AI for Business."}
          </RevealText>

          <p className="text-sm sm:text-base text-black/65 max-w-2xl mx-auto leading-relaxed font-light">
            Nexus Bot is a developing robotics product family from Westside Union—exploring practical, approachable roles for AI-enabled physical devices within everyday business environments.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              onClick={() => setSelectedParticipation("Closed Beta")}
              className="px-6 py-3.5 bg-nx-accent text-nx-accent-text text-xs font-medium rounded-xl hover:bg-nx-accent-hover transition-colors tracking-widest uppercase shadow-sm"
            >
              {PHYSICAL_AI_STATUS.primaryCtaLabel}
            </a>
            <Link
              href="/pricing"
              className="px-6 py-3.5 border border-black/20 text-black/80 text-xs font-medium rounded-xl hover:border-black/40 hover:text-black hover:bg-black/3 transition-all tracking-widest uppercase"
            >
              Explore Nexus Platform Today
            </Link>
          </div>

          <p className="text-[11px] text-black/50 max-w-2xl mx-auto leading-relaxed pt-2">
            Experimental development project · Participation is limited and subject to approval · Public commercial launch has not occurred · Prototype testing does not imply completed certifications, validated performance, or production readiness.
          </p>
        </div>
      </section>

      {/* ── 2. PRODUCT VISION & R&D MEDIA PLACEHOLDER ───────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <Tag>PRODUCT VISION &amp; R&amp;D</Tag>
            <h2 className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight leading-[1.12]">
              Developing and testing prototypes for real-world usefulness.
            </h2>
            <p className="text-xs sm:text-sm text-black/70 leading-relaxed">
              Our team is actively building and testing early prototypes to understand where physical AI genuinely helps small and mid-sized businesses—and where software workflows remain the simpler, better answer.
            </p>
            <p className="text-xs sm:text-sm text-black/70 leading-relaxed">
              We are focused on reliability, human-in-the-loop safety, and clear operational boundaries rather than novelty. Nexus Bot is an experimental development project, not a commercially deployed product.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-black/60">
              <FlaskConical className="w-4 h-4 text-purple-700 shrink-0" aria-hidden="true" />
              <span>Supervised Closed Beta testing · No commercial launch date announced</span>
            </div>
          </div>

          {/* Approved Prototype Demonstration Image */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-black/8 bg-white p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-black/50">
                  Approved Prototype Demonstration
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200/80">
                  Closed Beta R&amp;D
                </span>
              </div>

              <div className="relative w-full h-[380px] sm:h-[440px] rounded-xl bg-gradient-to-b from-nx-alt/60 to-white border border-black/6 overflow-hidden">
                <Image
                  src="/images/nexus-bot-prototype.jpg"
                  alt="Nexus Bot experimental prototype unit"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                  priority
                />
              </div>

              <p className="text-[11px] text-black/55 leading-relaxed">
                Early experimental Nexus Bot prototype shown for demonstration purposes. Hardware design, capabilities, and specifications remain in active development and are not final.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. POTENTIAL BUSINESS APPLICATIONS ──────────────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-3">
            <Tag>POTENTIAL BUSINESS APPLICATIONS</Tag>
            <h2 className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight">
              Broad research directions under study.
            </h2>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
              These are exploratory research areas—clearly distinct from proven, commercially available Nexus Platform capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESEARCH_DIRECTIONS.map((dir, i) => {
              const Icon = dir.icon
              return (
                <BentoCard key={dir.title} className="p-7 bg-nx-alt" delay={i * 60}>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${dir.tone}`}>
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white text-black/60 border border-black/8">
                      R&amp;D Direction
                    </span>
                  </div>
                  <h3 className="text-base font-medium text-nx-ink mb-2">{dir.title}</h3>
                  <p className="text-xs sm:text-sm text-black/65 leading-relaxed">{dir.desc}</p>
                </BentoCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 4. CONNECTION TO NEXUS PLATFORM ─────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-7 sm:p-8 rounded-2xl bg-white border border-black/7 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-xl bg-nx-alt border border-black/6 flex items-center justify-center">
              <Layers className="w-5 h-5 text-nx-ink/75" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-light text-nx-ink">Connection to the Nexus Platform</h3>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
              Conceptually, future Nexus Bot units are envisioned to coordinate with the broader Nexus ecosystem—receiving approved task context from the Nexus Platform and pairing with Nexus Sense where physical-space awareness is needed.
            </p>
            <Link
              href="/nexus-sense"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent hover:underline underline-offset-4 pt-1"
            >
              <span>Explore Nexus Sense vision</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="p-7 sm:p-8 rounded-2xl bg-white border border-black/7 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-xl bg-nx-alt border border-black/6 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-light text-nx-ink">Data Policy &amp; Experimental Status</h3>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
              Nexus does not automatically collect or retain camera, voice, or sensor recordings without an approved data policy, and does not use customer, employee, or visitor data for AI model training automatically.
            </p>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
              <strong>Nexus Bot is in Closed Beta — Applications Open</strong> and is not ready for unrestricted commercial deployment.
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. CLOSED BETA / EARLY ACCESS ───────────────────────────────────── */}
      <ClosedBetaSection onSelectParticipation={setSelectedParticipation} />

      {/* ── 6. PLANNED LEASE & PURCHASE OPTIONS ─────────────────────────────── */}
      <LeaseAndPurchaseSection />

      {/* ── 7. PARTNER PROGRAM ──────────────────────────────────────────────── */}
      <PartnerProgramSection onSelectParticipation={setSelectedParticipation} />

      {/* ── 8. FAQS ─────────────────────────────────────────────────────────── */}
      <PhysicalAiFaqSection faqs={NEXUS_BOT_FAQS} title="Nexus Bot questions & answers." />

      {/* ── EARLY ACCESS & PARTNER APPLICATION FORM ─────────────────────────── */}
      <EarlyAccessForm
        defaultProduct="Nexus Bot"
        selectedParticipation={selectedParticipation}
        title="Apply for Nexus Bot Early Access"
        subtitle="Apply to join our supervised Closed Beta testing program or register your interest as a Nexus Referral Partner. Participation is limited and subject to approval."
      />

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
