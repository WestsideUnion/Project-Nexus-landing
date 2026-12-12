"use client"

import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  Clock,
  FileText,
  MessageSquare,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Zap,
  Users,
} from "lucide-react"
import { Tag } from "@/components/shared-ui"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"

const SAVE_MONEY_CARDS = [
  {
    icon: FileText,
    title: "Automate recurring admin & summaries",
    description:
      "Prepare daily closing recaps, shift notes, checklists, and routine business documents without starting from scratch every day.",
    points: ["Daily operational summaries", "Recurring document prep", "Fewer manual handoffs"],
  },
  {
    icon: MessageSquare,
    title: "Cut repetitive customer back-and-forth",
    description:
      "Handle common questions about hours, pricing, booking links, and policies promptly—reducing missed or delayed inquiries during busy hours.",
    points: ["Instant approved replies", "After-hours inquiry capture", "Clear next steps"],
  },
  {
    icon: Clock,
    title: "Keep daily coordination consistent",
    description:
      "Organize reminders, open tasks, and follow-up lists in one place so owners spend less time chasing status updates across apps.",
    points: ["Fewer dropped tasks", "Clear daily priorities", "Less app switching"],
  },
] as const

const GROWTH_PILLARS = [
  {
    icon: Zap,
    title: "Respond to leads before they move on",
    desc: "Answer incoming inquiries promptly—even after hours or during peak rush—so fewer prospects go cold.",
  },
  {
    icon: CheckCircle2,
    title: "Keep every follow-up organized",
    desc: "Surface open quotes, callbacks, and customer requests so opportunities don't disappear inside busy inboxes.",
  },
  {
    icon: Users,
    title: "Deliver consistent customer service",
    desc: "Keep tone, policies, and review replies steady across shifts without adding administrative workload.",
  },
  {
    icon: TrendingUp,
    title: "Grow without scaling admin at the same rate",
    desc: "Support marketing campaigns, promotions, and higher order volume while keeping back-office overhead manageable.",
  },
] as const

export function NexusSaveMoneySection() {
  return (
    <section
      id="how-it-helps"
      className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-white scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-3">
              <PixelIcon type="platform" size={34} />
              <Tag>SAVE TIME &amp; REDUCE BUSYWORK</Tag>
            </div>
            <RevealText className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-nx-ink">
              {"Less busywork. More room to grow."}
            </RevealText>
            <p className="text-sm sm:text-base text-black/65 leading-relaxed">
              Every hour spent answering the same questions, chasing scattered notes, or compiling
              summaries is time taken away from customers and core operations.
            </p>
          </div>

          <a
            href="#business-impact"
            className="shrink-0 inline-flex items-center gap-2 text-xs font-medium text-nx-accent hover:underline underline-offset-4 self-start lg:self-end"
          >
            <span>Estimate your time recovered</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAVE_MONEY_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.title}
                className="rounded-2xl bg-nx-alt border border-black/7 p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-2xs"
              >
                <div className="space-y-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-black/8 flex items-center justify-center shadow-2xs">
                    <Icon className="w-5 h-5 text-nx-accent" aria-hidden="true" />
                  </div>
                  <h3 className="text-base sm:text-lg font-medium text-nx-ink leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-3 border-t border-black/6">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-xs text-black/75">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <p className="text-[11px] text-black/50 leading-relaxed">
          Time recovered represents working capacity that owners and teams can redirect toward
          customers, service quality, and growth—not an automatic payroll reduction or guaranteed
          cash saving.
        </p>
      </div>
    </section>
  )
}

export function NexusEarnMoreSection() {
  return (
    <section
      id="earn-more"
      className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-nx-alt scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-3">
            <PixelIcon type="agents" size={34} />
            <Tag>EARN MORE &amp; CAPTURE OPPORTUNITIES</Tag>
          </div>
          <RevealText className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-nx-ink">
            {"Don't just work faster. Build a business that can grow."}
          </RevealText>
          <p className="text-sm sm:text-base text-black/65 leading-relaxed">
            Missed calls, forgotten quotes, and delayed replies quietly cost growing businesses real
            opportunities. Nexus helps you stay responsive and organized as demand increases.
          </p>
        </div>

        {/* 4 Growth Opportunity Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GROWTH_PILLARS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-white border border-black/7 shadow-2xs space-y-3"
              >
                <div className="w-9 h-9 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-medium text-nx-ink leading-snug">{item.title}</h3>
                <p className="text-xs text-black/62 leading-relaxed">{item.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Realistic Before / After Business Scenario */}
        <div className="rounded-3xl bg-white border border-black/8 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-black/6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-nx-accent font-semibold block mb-1">
                REAL-WORLD EXAMPLE · LOCAL SERVICE &amp; HOSPITALITY
              </span>
              <h3 className="text-lg sm:text-xl font-medium text-nx-ink">
                How faster follow-up supports revenue opportunities
              </h3>
            </div>
            <Link
              href="/industries"
              className="text-xs font-medium text-nx-accent hover:underline underline-offset-4 shrink-0"
            >
              See all 8 industries →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Before */}
            <div className="p-5 rounded-2xl bg-nx-alt border border-black/6 space-y-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                <span className="text-xs font-mono uppercase tracking-wider text-amber-900 font-semibold">
                  Before Nexus
                </span>
              </div>
              <p className="text-xs sm:text-sm text-black/72 leading-relaxed">
                A prospective catering client or service customer calls during peak rush and sends
                an evening message asking for availability and a quote. The owner sees it 18 hours
                later—after the customer has already booked a competitor.
              </p>
              <ul className="space-y-1.5 text-xs text-black/60 pt-1">
                <li>• Inquiry sits unanswered during busy service hours</li>
                <li>• Quote follow-up forgotten between daily tasks</li>
                <li>• Promotions and review replies delayed for weeks</li>
              </ul>
            </div>

            {/* After */}
            <div className="p-5 rounded-2xl bg-emerald-50/55 border border-emerald-200/80 space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-900 font-semibold">
                  With Nexus Configured
                </span>
              </div>
              <p className="text-xs sm:text-sm text-nx-ink/85 leading-relaxed">
                Nexus acknowledges the inquiry promptly with approved information, captures the
                event or job details, prepares a draft quote or follow-up for owner review, and
                places it in the morning priority brief for 1-tap approval.
              </p>
              <ul className="space-y-1.5 text-xs text-emerald-950/80 pt-1">
                <li>• Prompt, helpful response within approved guidelines</li>
                <li>• Organized callback &amp; quote queue—nothing slips through</li>
                <li>• Owner approves sensitive pricing before anything is sent</li>
              </ul>
            </div>
          </div>

          <p className="text-[11px] text-black/50 leading-relaxed">
            Illustrative operational scenario. Nexus supports responsiveness, follow-up consistency,
            and marketing workflows; actual sales outcomes depend on your market, pricing, and
            service delivery.
          </p>
        </div>
      </div>
    </section>
  )
}
