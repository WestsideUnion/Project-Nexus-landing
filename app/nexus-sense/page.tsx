"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Cpu, Thermometer, Activity, Bell, ShieldCheck, Layers, ArrowRight } from "lucide-react"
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
import { NEXUS_SENSE_FAQS, PHYSICAL_AI_STATUS } from "@/lib/physical-ai-program"

const CONCEPTUAL_APPLICATIONS = [
  {
    title: "Environmental monitoring",
    desc: "Explore how ambient readings—such as temperature or storage conditions—could surface in your daily Nexus summary when thresholds need attention.",
    icon: Thermometer,
    tone: "text-sky-700 bg-sky-50 border-sky-200/70",
  },
  {
    title: "Equipment condition awareness",
    desc: "Conceptual status awareness for everyday workplace equipment, helping teams spot unusual operating patterns early.",
    icon: Cpu,
    tone: "text-emerald-700 bg-emerald-50 border-emerald-200/70",
  },
  {
    title: "Physical-space activity insights",
    desc: "Understand general foot-traffic rhythms and busy periods across physical spaces to help inform staffing and scheduling.",
    icon: Activity,
    tone: "text-purple-700 bg-purple-50 border-purple-200/70",
  },
  {
    title: "Operational alerts and notifications",
    desc: "Route selected physical-space updates into approved Nexus channels so owners and managers stay informed without checking separate dashboards.",
    icon: Bell,
    tone: "text-amber-700 bg-amber-50 border-amber-200/70",
  },
]

export default function NexusSensePage() {
  const [selectedParticipation, setSelectedParticipation] =
    useState<ParticipationInterestOption>("Closed Beta")

  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      <MobileNav />

      {/* ── 1. PRODUCT HERO & CLOSED BETA STATUS ────────────────────────────── */}
      <section className="pt-36 pb-20 px-6 md:px-12 lg:px-20 border-b border-black/6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Tag>NEXUS SENSE</Tag>
            <span className="px-3 py-1 rounded-full text-[10px] tracking-widest bg-amber-50 text-amber-800 border border-amber-200/80 font-mono uppercase font-medium">
              {PHYSICAL_AI_STATUS.badgeLabel}
            </span>
          </div>

          <RevealText className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-nx-ink leading-[1.08]">
            {"Intelligent Sensing for Connected Business."}
          </RevealText>

          <p className="text-sm sm:text-base text-black/65 max-w-2xl mx-auto leading-relaxed font-light">
            Nexus Sense is an upcoming family of connected sensing products from Westside Union—designed to help businesses understand what is happening in their physical spaces and connect those insights with everyday Nexus workflows.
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
            In active development · Participation is limited and subject to approval · Public commercial launch has not occurred · Prototype testing does not imply completed certifications, validated performance, or production readiness.
          </p>
        </div>
      </section>

      {/* ── 2. PRODUCT VISION ───────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Tag>PRODUCT VISION</Tag>
            <h2 className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight leading-[1.12]">
              A family of connected sensing products, not a single sensor.
            </h2>
            <p className="text-xs sm:text-sm text-black/70 leading-relaxed">
              Most small-business software only sees what happens inside an inbox, calendar, or point-of-sale system. Yet much of real business work happens in physical rooms—storage areas, storefronts, service bays, and customer spaces.
            </p>
            <p className="text-xs sm:text-sm text-black/70 leading-relaxed">
              Nexus Sense is being explored as a family of purpose-built sensing devices that bring helpful context from physical environments into the same plain-language assistant owners already use—supporting calmer, more informed operational decisions.
            </p>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white border border-black/7 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-black/50">
                Conceptual Flow
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-50 text-amber-800 border border-amber-200/80">
                Exploratory
              </span>
            </div>
            <div className="space-y-3">
              {[
                { step: "01", label: "Physical Environment", detail: "Sensing device observes authorized space context under an approved data policy" },
                { step: "02", label: "Nexus Platform", detail: "Summarizes patterns and checks owner-defined rules" },
                { step: "03", label: "Owner Approval", detail: "Sends a clear alert or proposed follow-up for review" },
              ].map((row) => (
                <div key={row.step} className="p-3.5 rounded-xl bg-nx-alt border border-black/6 flex items-start gap-3">
                  <span className="text-[11px] font-mono text-nx-accent font-semibold mt-0.5">{row.step}</span>
                  <div>
                    <div className="text-xs font-medium text-nx-ink">{row.label}</div>
                    <div className="text-[11px] text-black/60 mt-0.5">{row.detail}</div>
                  </div>
                </div>
              ))}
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
              Potential applications we are exploring.
            </h2>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
              The examples below illustrate conceptual directions under exploration. They are not confirmed commercial features, hardware specifications, or guaranteed capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONCEPTUAL_APPLICATIONS.map((app, i) => {
              const Icon = app.icon
              return (
                <BentoCard key={app.title} className="p-7 bg-nx-alt" delay={i * 60}>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${app.tone}`}>
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white text-black/60 border border-black/8">
                      Conceptual Example
                    </span>
                  </div>
                  <h3 className="text-base font-medium text-nx-ink mb-2">{app.title}</h3>
                  <p className="text-xs sm:text-sm text-black/65 leading-relaxed">{app.desc}</p>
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
            <h3 className="text-xl font-light text-nx-ink">Connected to the Nexus Platform</h3>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
              Rather than creating another disconnected app to monitor, Nexus Sense is designed to connect directly to your Nexus Platform through authorized business workflows—keeping alerts, daily briefs, and team follow-ups in one place.
            </p>
            <Link
              href="/#workflow"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent hover:underline underline-offset-4 pt-1"
            >
              <span>See how Nexus workflows operate</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="p-7 sm:p-8 rounded-2xl bg-white border border-black/7 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-xl bg-nx-alt border border-black/6 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-light text-nx-ink">Data Policy &amp; Development Stage</h3>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
              Nexus does not automatically collect or retain camera, voice, or sensor recordings without an approved data policy, and does not use submitted workplace data for AI training without explicit agreement.
            </p>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
              <strong>Nexus Sense is in Closed Beta — Applications Open</strong> and is not yet commercially available.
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
      <PhysicalAiFaqSection faqs={NEXUS_SENSE_FAQS} title="Nexus Sense questions & answers." />

      {/* ── EARLY ACCESS & PARTNER APPLICATION FORM ─────────────────────────── */}
      <EarlyAccessForm
        defaultProduct="Nexus Sense"
        selectedParticipation={selectedParticipation}
        title="Apply for Nexus Sense Early Access"
        subtitle="Apply for the Closed Beta testing phase or register your interest as a Nexus Referral Partner. Participation is limited and subject to approval."
      />

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
