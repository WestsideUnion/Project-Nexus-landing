"use client"

import React from "react"
import Link from "next/link"
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Landmark,
  Lightbulb,
  Rocket,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { ConsultationForm } from "@/components/consultation-form"
import { Tag, FaqAccordionItem, BackToTop } from "@/components/shared-ui"
import { ALL_FAQS } from "@/lib/site-data"

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Your Business Idea",
    icon: Lightbulb,
    owner: "Founder + Westside Union",
    ownerTone: "bg-nx-accent-soft text-nx-accent border-nx-accent/20",
    desc: "Start with a focused setup consultation to confirm your province, basic structure, and readiness for a straightforward Canadian corporate setup.",
  },
  {
    step: "02",
    title: "Business Details & Documentation",
    icon: FileCheck2,
    owner: "Westside Union + Founder",
    ownerTone: "bg-nx-accent-soft text-nx-accent border-nx-accent/20",
    desc: "Westside Union helps organize required company information and filing details while you review and confirm accuracy.",
  },
  {
    step: "03",
    title: "Corporation Registration",
    icon: Building2,
    owner: "Coordinated by Westside Union · Issued by Government Registry",
    ownerTone: "bg-amber-50 text-amber-900 border-amber-200/80",
    desc: "Westside Union coordinates the appropriate registration or incorporation submission. Official incorporation documents are issued by the applicable federal or provincial government registry.",
  },
  {
    step: "04",
    title: "Business Banking Application & Verification",
    icon: Landmark,
    owner: "Assisted by Westside Union · Approved by Financial Institution",
    ownerTone: "bg-amber-50 text-amber-900 border-amber-200/80",
    desc: "We assist with preparing your business banking application and onboarding package. Identity verification, account approval, and activation are handled directly by the bank.",
  },
  {
    step: "05",
    title: "Your Business Setup",
    icon: Rocket,
    owner: "Ready for Initial Operations",
    ownerTone: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
    desc: "Receive your organized company records and transition smoothly into initial business operations—with optional Nexus AI assistance available separately whenever you are ready.",
  },
] as const

export default function StartBusinessCanadaPage() {
  const founderFaqs = ALL_FAQS.filter((f) => f.category === "Start Your Business — Canada")

  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      <MobileNav />

      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <section className="pt-36 pb-20 px-6 md:px-12 lg:px-20 border-b border-black/6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-5 flex flex-col items-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Tag>WESTSIDE UNION CORP. · FOR FOUNDERS</Tag>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] tracking-widest bg-nx-accent-soft text-nx-accent font-mono uppercase font-medium">
              CANADA
            </span>
          </div>

          <RevealText className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-nx-ink leading-[1.06] text-balance">
            {"Start Your Canadian Business in Under 7 Business Days.*"}
          </RevealText>

          <p className="text-sm sm:text-base text-black/68 max-w-2xl mx-auto leading-relaxed font-light">
            From corporation registration to business banking setup, Westside Union helps new
            founders navigate the steps to get their businesses established—without figuring
            everything out alone.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#contact"
              className="px-7 py-3.5 bg-nx-accent text-nx-accent-text text-xs font-semibold rounded-xl hover:bg-nx-accent-hover transition-colors tracking-widest uppercase shadow-sm"
            >
              Start Your Business
            </a>
            <a
              href="#founder-journey"
              className="px-6 py-3.5 border border-black/20 text-black/80 text-xs font-medium rounded-xl hover:border-black/40 hover:text-black hover:bg-black/3 transition-all tracking-widest uppercase"
            >
              How It Works
            </a>
          </div>

          <p className="pt-3 text-[11px] text-black/52 max-w-2xl leading-relaxed">
            *Target timeline for eligible, complete applications. Government processing, identity
            verification, and bank-account approval may affect completion. Banking availability and
            activation are subject to the financial institution.
          </p>
        </div>
      </section>

      {/* ── 2. VISUAL 5-STEP JOURNEY ────────────────────────────────────────── */}
      <section
        id="founder-journey"
        className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6 scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3 flex flex-col items-center">
            <PixelIcon type="workflow" size={38} />
            <Tag>HOW IT WORKS</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              From business idea to established company.
            </h2>
            <p className="text-xs sm:text-sm text-black/62 max-w-xl leading-relaxed">
              A clear view of every step—including which milestones Westside Union coordinates and
              which depend on government registries or your chosen bank.
            </p>
          </div>

          <div className="space-y-3">
            {JOURNEY_STEPS.map((item, idx) => {
              const Icon = item.icon
              return (
                <React.Fragment key={item.step}>
                  <div className="rounded-2xl bg-white border border-black/7 p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="w-8 h-8 rounded-full bg-nx-accent text-nx-accent-text text-xs font-mono font-semibold flex items-center justify-center">
                        {item.step}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-nx-alt border border-black/7 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-medium text-nx-ink">{item.title}</h3>
                        <span
                          className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${item.ownerTone}`}
                        >
                          {item.owner}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {idx < JOURNEY_STEPS.length - 1 && (
                    <div className="flex justify-center" aria-hidden="true">
                      <ArrowDown className="w-4 h-4 text-black/25" />
                    </div>
                  )}
                </React.Fragment>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 3. TRANSPARENT INCLUSIONS, EXCLUSIONS & BOUNDARIES ──────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <Tag>SERVICE SCOPE &amp; TRANSPARENCY</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              What Westside Union handles—and what stays with registries, banks, and licensed
              professionals.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Inclusions */}
            <div className="p-6 sm:p-7 rounded-2xl bg-nx-alt border border-black/7 space-y-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                <h3 className="text-base font-medium text-nx-ink">What the Service Covers</h3>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-black/72 leading-relaxed">
                <li>• Initial business setup consultation tailored to your Canadian launch.</li>
                <li>• Coordinating appropriate corporation registration or incorporation.</li>
                <li>• Preparing and organizing required company information and documentation.</li>
                <li>• Assisting with the business banking application and onboarding process.</li>
                <li>
                  • Supporting the transition from business formation to initial business
                  operations.
                </li>
              </ul>
            </div>

            {/* Fees, Exclusions & Responsibilities */}
            <div className="p-6 sm:p-7 rounded-2xl bg-nx-alt border border-black/7 space-y-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-nx-accent shrink-0" aria-hidden="true" />
                <h3 className="text-base font-medium text-nx-ink">
                  Fees, Exclusions &amp; Founder Responsibilities
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-black/72 leading-relaxed">
                <li>
                  • <strong>Transparent pricing:</strong> Service fees and third-party government
                  filing or NUANS fees are confirmed in writing before work begins.
                </li>
                <li>
                  • <strong>Founder responsibilities:</strong> Provide accurate corporate details,
                  approve filings promptly, and complete identity verification directly with
                  registries and banks.
                </li>
                <li>
                  • <strong>No guaranteed approvals:</strong> Corporate name approval,
                  incorporation issuance, and bank account opening are independent decisions of the
                  applicable registry or financial institution.
                </li>
                <li>
                  • <strong>Separate from Nexus AI:</strong> Purchasing business formation support
                  does not automatically include or require a Nexus subscription.
                </li>
              </ul>
            </div>
          </div>

          {/* Institutional Boundary + Document Security Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-amber-50/55 border border-amber-200/80 space-y-1.5 text-xs text-amber-950 leading-relaxed">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Important Regulatory &amp; Institutional Notice</span>
              </div>
              <p>
                Westside Union Corp. provides business setup assistance and coordination. Westside
                Union is not a bank, licensed legal practice, accounting firm, or financial
                institution. When legal, tax, immigration, or regulated professional advice is
                needed, we can refer you to appropriately qualified Canadian professionals.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-nx-accent-soft/55 border border-nx-accent/20 space-y-1.5 text-xs text-nx-ink/85 leading-relaxed">
              <div className="flex items-center gap-2 font-semibold text-nx-ink">
                <ShieldCheck className="w-4 h-4 text-nx-accent shrink-0" aria-hidden="true" />
                <span>Document &amp; Credential Security</span>
              </div>
              <p>
                Please do not submit government IDs, Social Insurance Numbers (SINs), or banking
                credentials through the public inquiry form below. Required verification documents
                are collected only through secure onboarding channels after engagement, or directly
                with the government registry or financial institution.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-nx-alt border border-black/6 text-[11px] text-black/55 text-center">
            Official Canadian government resources:{" "}
            <a
              href="https://www.canada.ca/en/services/business/start.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-black"
            >
              Canada.ca Starting a Business ↗
            </a>{" "}
            ·{" "}
            <a
              href="https://ised-isde.canada.ca/site/corporations-canada/en"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-black"
            >
              Corporations Canada ↗
            </a>
          </div>
        </div>
      </section>

      {/* ── 4. OPTIONAL NEXT STEP: DISCOVER NEXUS ───────────────────────────── */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-5xl mx-auto rounded-3xl bg-white border border-black/8 p-8 sm:p-10 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-[10px] font-mono uppercase tracking-widest text-nx-accent font-semibold block">
              OPTIONAL NEXT STEP · WESTSIDE UNION &amp; NEXUS
            </span>
            <h2
              className="text-2xl sm:text-3xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Your business is established. What&apos;s next?
            </h2>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
              <strong>Westside Union helps businesses get started. Nexus helps businesses operate
              and grow.</strong> Once your corporation is up and running, explore how Nexus can
              help with everyday operations, customer communication, and future growth.
            </p>
          </div>
          <Link
            href="/pricing"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-semibold uppercase tracking-[0.14em] hover:bg-nx-accent-hover transition-colors shadow-sm"
          >
            <span>Discover Nexus</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── 5. FOUNDER FAQ ──────────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center">
            <Tag>FOUNDER FAQ</Tag>
            <h2 className="text-3xl font-light text-nx-ink mt-3">
              Questions from new founders.
            </h2>
          </div>

          <div className="divide-y divide-black/6 bg-nx-alt rounded-2xl border border-black/7 px-6 sm:px-8 py-2">
            {founderFaqs.map((faq) => (
              <FaqAccordionItem
                key={faq.id}
                question={faq.question}
                answer={faq.answer}
                link={faq.link}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. SEPARATE FOUNDER INQUIRY CTA ─────────────────────────────────── */}
      <ConsultationForm
        defaultPackage="Start Your Business — Canada"
        title="Start your Canadian business with Westside Union."
        subtitle="Tell us your province, business idea, and target timeline. Please do not include government IDs or banking credentials in this initial inquiry form."
      />

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
