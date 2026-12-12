"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, BookOpen, Cpu, Layers, ShieldAlert } from "lucide-react"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { ConsultationForm } from "@/components/consultation-form"
import { Tag, FaqAccordionItem, BackToTop } from "@/components/shared-ui"
import { FAQ_CATEGORIES, ALL_FAQS, AI_PRODUCT_COMPARISON } from "@/lib/site-data"

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const categories = ["All", ...FAQ_CATEGORIES]

  const filteredFaqs =
    selectedCategory === "All"
      ? ALL_FAQS
      : ALL_FAQS.filter((f) => f.category === selectedCategory)

  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      <MobileNav />

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section className="pt-36 pb-16 px-6 md:px-12 lg:px-20 border-b border-black/6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-4 flex flex-col items-center">
          <PixelIcon type="workflow" size={40} />
          <Tag>HELP &amp; FAQ</Tag>
          <RevealText className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-nx-ink leading-[1.08]">
            {"Plain-English answers for busy owners."}
          </RevealText>
          <p className="text-sm sm:text-base text-black/65 max-w-2xl mx-auto leading-relaxed font-light">
            Everything you need to know about how Nexus compares with other AI products, Nexus Intelligence &amp; Hybrid AI, the upcoming Nexus Knowledge Library, team access, plans, and billing.
          </p>
        </div>
      </section>

      {/* ── FAQ DIRECTORY ───────────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-nx-alt">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs tracking-wider transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-nx-accent text-nx-accent-text font-medium shadow-xs"
                    : "bg-white border border-black/10 text-black/60 hover:text-black hover:border-black/25"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ Accordion List */}
          <div className="bg-white rounded-2xl border border-black/7 px-6 sm:px-8 py-2 shadow-sm divide-y divide-black/6">
            {filteredFaqs.map((faq) => (
              <FaqAccordionItem key={faq.id} question={faq.question} answer={faq.answer} />
            ))}
          </div>

          {/* ── AI LANDSCAPE COMPARISON (FAIR & FACTUAL) ──────────────────── */}
          <div
            id="ai-comparison"
            className="rounded-2xl bg-white border border-black/7 p-6 sm:p-8 shadow-sm space-y-5 scroll-mt-28"
          >
            <div className="space-y-2">
              <Tag>AI PRODUCT LANDSCAPE</Tag>
              <h2 className="text-2xl sm:text-3xl font-light text-nx-ink tracking-tight">
                How Nexus fits alongside other AI products.
              </h2>
              <p className="text-xs sm:text-sm text-black/65 leading-relaxed max-w-3xl">
                Leading AI products overlap in capability and serve real personal and business
                needs. Nexus brings business-specific intelligence, specialized knowledge, and
                flexible AI together in one managed ecosystem—built around the way your business
                actually operates.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-black/7">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-nx-alt border-b border-black/7 text-[10px] font-mono uppercase tracking-widest text-black/55">
                    <th className="py-3.5 px-4 font-medium w-44">Product</th>
                    <th className="py-3.5 px-4 font-medium">Primary Positioning</th>
                    <th className="py-3.5 px-4 font-medium text-right w-32">Official Site</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/6 text-xs">
                  {AI_PRODUCT_COMPARISON.map((row) => (
                    <tr
                      key={row.product}
                      className={row.highlight ? "bg-nx-accent-soft/45" : "bg-white"}
                    >
                      <td className="py-3.5 px-4 font-medium text-nx-ink whitespace-nowrap">
                        {row.product}
                      </td>
                      <td className="py-3.5 px-4 text-black/72 leading-relaxed">
                        {row.positioning}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        {row.external ? (
                          <a
                            href={row.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-nx-accent hover:underline underline-offset-2"
                          >
                            <span>Visit site</span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            href={row.href}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-nx-accent hover:underline underline-offset-2"
                          >
                            <span>View plans →</span>
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-black/50 leading-relaxed">
              These descriptions reflect primary product emphases, not exclusive audiences. Product
              features evolve rapidly; visit each provider&apos;s official website for the latest
              capabilities.
            </p>
          </div>

          {/* ── NEXUS INTELLIGENCE, KNOWLEDGE LIBRARY & HYBRID AI EXPLAINER ── */}
          <div
            id="nexus-intelligence-overview"
            className="rounded-2xl bg-white border border-black/7 p-6 sm:p-8 shadow-sm space-y-6 scroll-mt-28"
          >
            <div className="space-y-2">
              <Tag>NEXUS INTELLIGENCE &amp; HYBRID AI</Tag>
              <h2 className="text-2xl sm:text-3xl font-light text-nx-ink tracking-tight">
                One business ecosystem. The flexibility to use the right intelligence for the task.
              </h2>
              <p className="text-xs sm:text-sm text-black/65 leading-relaxed max-w-3xl">
                Nexus separates model intelligence, curated reference knowledge, and external model
                routing so each layer does what it does best—without confusing a trained model with
                a citable knowledge library or a software runtime.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-xl bg-nx-alt border border-black/6 space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-white border border-black/8 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-medium text-nx-ink">
                  Nexus Industry AI Models
                </h3>
                <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-black/8 text-black/55">
                  Development Initiative
                </span>
                <p className="text-xs text-black/65 leading-relaxed">
                  An ongoing industry-model development initiative exploring domain-adapted models
                  for selected business and operational tasks—distinct from our curated reference
                  libraries and runtime infrastructure.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-nx-alt border border-black/6 space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-white border border-black/8 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-medium text-nx-ink">Nexus Knowledge Library</h3>
                <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-nx-accent-soft text-nx-accent border border-nx-accent/20">
                  Upcoming · Edge &amp; Enterprise
                </span>
                <p className="text-xs text-black/65 leading-relaxed">
                  Source-backed, jurisdiction-scoped reference collections (tax, accounting, legal
                  and regulatory references, HR compliance, and industry procedures) with citations,
                  update dates, and versioning—updated without requiring model retraining.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-nx-alt border border-black/6 space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-white border border-black/8 flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-medium text-nx-ink">Hybrid AI</h3>
                <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70">
                  Model-Flexible Architecture
                </span>
                <p className="text-xs text-black/65 leading-relaxed">
                  Designed to combine supported Nexus intelligence with approved external model APIs
                  (potentially including OpenAI, Anthropic, Google, and xAI) subject to provider
                  availability, privacy rules, costs, and plan entitlements.
                </p>
              </div>
            </div>

            {/* API vs Consumer Subscription vs Standalone Agent + Advisory Boundary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-nx-alt/70 border border-black/6 space-y-1.5 text-xs text-black/68 leading-relaxed">
                <h4 className="font-medium text-nx-ink">
                  Model APIs vs. Consumer Plans vs. Standalone Agents
                </h4>
                <p>
                  An <strong>authorized model API</strong> lets Nexus route tasks to an external AI
                  model under business terms. A <strong>consumer subscription</strong> (such as
                  personal ChatGPT or Claude) does not automatically include API access.{" "}
                  <strong>Standalone autonomous agents</strong> (Dots, Duet, Grok Bot, Muse) can
                  coexist via standard exports or approved workflows, but Nexus does not directly
                  control another vendor&apos;s autonomous agent.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/55 border border-amber-200/70 space-y-1.5 text-xs text-amber-950 leading-relaxed">
                <div className="flex items-center gap-1.5 font-medium">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <h4>Jurisdiction &amp; Professional Advice Boundary</h4>
                </div>
                <p>
                  Canadian tax, employment, licensing, and legal rules vary by province—Ontario
                  rules do not automatically apply nationwide. Nexus helps locate references,
                  organize documents, and prepare questions for professionals, but does not replace
                  licensed lawyers, accountants, tax advisers, or clinicians.
                </p>
              </div>
            </div>
          </div>

          {/* Contextual Links Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-6">
            <Link
              href="/pricing"
              className="p-4 rounded-xl bg-white border border-black/6 text-center hover:border-black/20 transition-colors shadow-xs"
            >
              <span className="text-xs font-medium text-nx-ink block">View Packages</span>
              <span className="text-[10px] text-black/50">Cloud, Edge &amp; Enterprise →</span>
            </Link>
            <Link
              href="/nexus-edge"
              className="p-4 rounded-xl bg-white border border-black/6 text-center hover:border-black/20 transition-colors shadow-xs"
            >
              <span className="text-xs font-medium text-nx-ink block">Nexus Edge</span>
              <span className="text-[10px] text-black/50">Dedicated capacity →</span>
            </Link>
            <Link
              href="/connections"
              className="p-4 rounded-xl bg-white border border-black/6 text-center hover:border-black/20 transition-colors shadow-xs"
            >
              <span className="text-xs font-medium text-nx-ink block">Integrations</span>
              <span className="text-[10px] text-black/50">Works with your tools →</span>
            </Link>
            <Link
              href="/start-business-canada"
              className="p-4 rounded-xl bg-white border border-black/6 text-center hover:border-black/20 transition-colors shadow-xs"
            >
              <span className="text-xs font-medium text-nx-ink block">For Founders</span>
              <span className="text-[10px] text-black/50">Canada Launch Program →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONSULTATION CTA ────────────────────────────────────────────────── */}
      <ConsultationForm
        title="Have a specific question about your operations?"
        subtitle="Book a free consultation and we will answer your workflow, integration, or privacy questions directly."
      />

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
