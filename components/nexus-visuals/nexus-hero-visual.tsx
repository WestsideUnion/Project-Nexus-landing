"use client"

import React from "react"
import Image from "next/image"
import { ArrowDown, MessageSquare, CalendarCheck, ShieldCheck } from "lucide-react"

export function NexusHeroVisual() {
  const pillars = [
    {
      icon: MessageSquare,
      title: "Customer Inquiries & Voice Calls",
      detail: "Handles routine calls, messages, and review replies in your business voice.",
      tone: "bg-sky-50 text-sky-700 border-sky-200/70",
    },
    {
      icon: CalendarCheck,
      title: "Daily Admin & Follow-Ups",
      detail: "Keeps bookings, quotes, and shift handoffs organized without manual chasing.",
      tone: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    },
    {
      icon: ShieldCheck,
      title: "Owner Approval & Control",
      detail: "Staff and owners review key actions with one tap—nothing goes out unapproved.",
      tone: "bg-slate-100 text-slate-700 border-black/10",
    },
  ]

  return (
    <div className="w-full rounded-2xl bg-white/92 backdrop-blur-md border border-black/8 p-6 sm:p-8 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-black/6">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-nx-alt border border-black/8 flex items-center justify-center p-1.5">
            <Image
              src="/nexus-logo.svg"
              alt="Nexus"
              width={20}
              height={20}
              className="object-contain"
            />
          </div>
          <div>
            <div className="text-xs font-medium text-nx-ink">Nexus Business Assistant</div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-black/45">
              Connected to your existing tools
            </div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[10px] font-mono uppercase tracking-wider text-emerald-800">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          Managed
        </span>
      </div>

      {/* 3 Pillars */}
      <div className="space-y-3">
        {pillars.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className="p-3.5 sm:p-4 rounded-xl bg-nx-alt/80 border border-black/6 flex items-start gap-3.5"
            >
              <div
                className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${item.tone}`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xs sm:text-sm font-medium text-nx-ink">
                  {item.title}
                </h2>
                <p className="text-[11px] sm:text-xs text-black/60 leading-relaxed mt-0.5">
                  {item.detail}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Anchor CTA to Business Impact Section */}
      <div className="pt-2 border-t border-black/6 flex items-center justify-between gap-3">
        <span className="text-[11px] text-black/55">
          See how much time your team could recover each month.
        </span>
        <a
          href="#business-impact"
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-nx-ink text-white text-[11px] font-medium hover:opacity-90 transition-opacity"
        >
          <span>View Impact</span>
          <ArrowDown className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
