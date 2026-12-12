"use client"

import React, { useState } from "react"
import Link from "next/link"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { ConsultationForm } from "@/components/consultation-form"
import { Tag, FaqAccordionItem, BackToTop } from "@/components/shared-ui"
import { FAQ_CATEGORIES, ALL_FAQS } from "@/lib/site-data"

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
            Quick, clear answers about how Nexus works for business owners and teams, Nexus
            Intelligence, integrations, plans, and billing.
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
              <FaqAccordionItem
                key={faq.id}
                question={faq.question}
                answer={faq.answer}
                link={faq.link}
              />
            ))}
          </div>

          {/* Contextual Links Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-6">
            <Link
              href="/solutions/nexus-intelligence"
              className="p-4 rounded-xl bg-white border border-nx-accent/25 text-center hover:border-nx-accent/50 transition-colors shadow-xs"
            >
              <span className="text-xs font-medium text-nx-ink block">Nexus Intelligence</span>
              <span className="text-[10px] text-nx-accent">Models, Knowledge &amp; Comparison →</span>
            </Link>
            <Link
              href="/pricing"
              className="p-4 rounded-xl bg-white border border-black/6 text-center hover:border-black/20 transition-colors shadow-xs"
            >
              <span className="text-xs font-medium text-nx-ink block">View Packages</span>
              <span className="text-[10px] text-black/50">Cloud, Edge &amp; Enterprise →</span>
            </Link>
            <Link
              href="/team-access"
              className="p-4 rounded-xl bg-white border border-black/6 text-center hover:border-black/20 transition-colors shadow-xs"
            >
              <span className="text-xs font-medium text-nx-ink block">Team Access</span>
              <span className="text-[10px] text-black/50">Roles &amp; permissions →</span>
            </Link>
            <Link
              href="/connections"
              className="p-4 rounded-xl bg-white border border-black/6 text-center hover:border-black/20 transition-colors shadow-xs"
            >
              <span className="text-xs font-medium text-nx-ink block">Integrations</span>
              <span className="text-[10px] text-black/50">Works with your tools →</span>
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
