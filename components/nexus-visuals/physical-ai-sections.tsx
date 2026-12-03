"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Handshake, KeyRound, ShoppingBag, Sparkles } from "lucide-react"
import { BentoCard, FaqAccordionItem, Tag } from "@/components/shared-ui"
import {
  CLOSED_BETA_PROGRAM,
  OWNERSHIP_OPTIONS,
  PARTNER_PROGRAM,
  PhysicalAiFaq,
} from "@/lib/physical-ai-program"
import { ParticipationInterestOption } from "@/components/early-access-form"

export function ClosedBetaSection({
  onSelectParticipation,
}: {
  onSelectParticipation?: (choice: ParticipationInterestOption) => void
}) {
  return (
    <section
      id="closed-beta"
      className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <Tag>{CLOSED_BETA_PROGRAM.tag}</Tag>
            <h2 className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight leading-[1.1]">
              {CLOSED_BETA_PROGRAM.heading}
            </h2>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
              {CLOSED_BETA_PROGRAM.intro}
            </p>
          </div>
          <a
            href="#contact"
            onClick={() => onSelectParticipation?.("Closed Beta")}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium tracking-widest uppercase hover:bg-nx-accent-hover transition-colors shadow-sm shrink-0 self-start lg:self-auto"
          >
            <span>{CLOSED_BETA_PROGRAM.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLOSED_BETA_PROGRAM.benefits.map((benefit, i) => (
            <BentoCard key={benefit.title} className="p-7 bg-nx-alt" delay={i * 60}>
              <div className="w-9 h-9 rounded-xl bg-white border border-black/7 flex items-center justify-center mb-4">
                <Sparkles className="w-4 h-4 text-nx-accent" aria-hidden="true" />
              </div>
              <h3 className="text-base font-medium text-nx-ink mb-2">{benefit.title}</h3>
              <p className="text-xs sm:text-sm text-black/65 leading-relaxed">{benefit.desc}</p>
            </BentoCard>
          ))}
        </div>

        <p className="text-[11px] text-black/55 leading-relaxed">
          {CLOSED_BETA_PROGRAM.caveat}
        </p>
      </div>
    </section>
  )
}

export function LeaseAndPurchaseSection() {
  return (
    <section
      id="ownership-options"
      className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="max-w-3xl space-y-3">
          <Tag>PLANNED COMMERCIAL OPTIONS</Tag>
          <h2 className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight leading-[1.1]">
            {OWNERSHIP_OPTIONS.heading}
          </h2>
          <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
            {OWNERSHIP_OPTIONS.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Option A — Hardware Leasing */}
          <div className="p-7 sm:p-8 rounded-2xl bg-white border border-black/8 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-nx-alt border border-black/7 flex items-center justify-center">
                    <KeyRound className="w-4 h-4 text-sky-700" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-black/55">
                    {OWNERSHIP_OPTIONS.lease.label}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200/80">
                  {OWNERSHIP_OPTIONS.lease.badge}
                </span>
              </div>

              <h3 className="text-xl font-medium text-nx-ink">{OWNERSHIP_OPTIONS.lease.title}</h3>

              <ul className="space-y-2.5">
                {OWNERSHIP_OPTIONS.lease.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-black/70 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Option B — Hardware Purchase */}
          <div className="p-7 sm:p-8 rounded-2xl bg-white border border-black/8 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-nx-alt border border-black/7 flex items-center justify-center">
                    <ShoppingBag className="w-4 h-4 text-purple-700" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-black/55">
                    {OWNERSHIP_OPTIONS.purchase.label}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200/80">
                  {OWNERSHIP_OPTIONS.purchase.badge}
                </span>
              </div>

              <h3 className="text-xl font-medium text-nx-ink">{OWNERSHIP_OPTIONS.purchase.title}</h3>

              <ul className="space-y-2.5">
                {OWNERSHIP_OPTIONS.purchase.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-black/70 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Subscription Eligibility & Contract Notice */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-black/65 leading-relaxed max-w-3xl">
            {OWNERSHIP_OPTIONS.eligibilityNote}
          </p>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/nexus-edge"
              className="text-xs font-medium text-nx-accent hover:underline underline-offset-4 whitespace-nowrap"
            >
              Explore Nexus Edge →
            </Link>
            <Link
              href="/pricing"
              className="text-xs font-medium text-black/70 hover:text-black hover:underline underline-offset-4 whitespace-nowrap"
            >
              Compare Plans →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PartnerProgramSection({
  onSelectParticipation,
}: {
  onSelectParticipation?: (choice: ParticipationInterestOption) => void
}) {
  return (
    <section
      id="partner-program"
      className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2">
            <Handshake className="w-4 h-4 text-nx-accent" aria-hidden="true" />
            <Tag>{PARTNER_PROGRAM.tag}</Tag>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight leading-[1.1]">
            {PARTNER_PROGRAM.heading}
          </h2>
          <p className="text-xs sm:text-sm text-black/65 leading-relaxed max-w-xl">
            {PARTNER_PROGRAM.copy}
          </p>
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => onSelectParticipation?.("Referral Partner")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-black/20 text-nx-ink text-xs font-medium tracking-widest uppercase hover:border-black/40 hover:bg-nx-alt transition-all"
            >
              <span>{PARTNER_PROGRAM.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <p className="text-[11px] text-black/55 leading-relaxed pt-1">
            {PARTNER_PROGRAM.note}
          </p>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-nx-alt border border-black/7 space-y-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-black/50">
            Program Roles
          </div>
          {PARTNER_PROGRAM.distinctions.map((item) => (
            <div key={item.role} className="p-3.5 rounded-xl bg-white border border-black/6">
              <div className="text-xs font-medium text-nx-ink">{item.role}</div>
              <div className="text-[11px] text-black/60 mt-0.5 leading-relaxed">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PhysicalAiFaqSection({
  faqs,
  title = "Frequently asked questions.",
}: {
  faqs: PhysicalAiFaq[]
  title?: string
}) {
  return (
    <section
      id="faq"
      className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 space-y-3">
          <Tag>QUESTIONS &amp; ANSWERS</Tag>
          <h2 className="text-2xl sm:text-3xl font-light text-nx-ink tracking-tight">
            {title}
          </h2>
        </div>

        <div className="space-y-0 divide-y divide-black/6 bg-white rounded-2xl border border-black/7 px-6 sm:px-8 py-2 shadow-xs">
          {faqs.map((faq) => (
            <FaqAccordionItem key={faq.id} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  )
}
