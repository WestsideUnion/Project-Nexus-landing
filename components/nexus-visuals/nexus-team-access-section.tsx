"use client"

import React from "react"
import Link from "next/link"
import {
  ShieldCheck,
  Database,
  Wrench,
  CheckCircle2,
  Lock,
  ArrowRight,
  Users,
  UserCheck,
  User,
  Layers,
} from "lucide-react"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"
import { Tag } from "@/components/shared-ui"

const ROLE_TIERS = [
  {
    id: "owner",
    role: "Business Owner",
    badge: "Full Oversight",
    icon: ShieldCheck,
    accentBg: "bg-nx-accent-soft",
    accentBorder: "border-nx-accent/25",
    accentText: "text-nx-accent",
    summary: "Full authorized oversight across business data, connected systems, staff roles, and final approvals.",
    capabilities: [
      "Invites staff & assigns roles",
      "Sets data, tool & approval rules",
      "Reviews sensitive actions & financials",
    ],
  },
  {
    id: "manager",
    role: "Manager",
    badge: "Operational Scope",
    icon: UserCheck,
    accentBg: "bg-emerald-50",
    accentBorder: "border-emerald-200/80",
    accentText: "text-emerald-800",
    summary: "Accesses approved operational tools, shift handovers, and team workflows within defined limits.",
    capabilities: [
      "Reviews operational issues & handovers",
      "Uses approved scheduling & ops tools",
      "Routes refunds & policy exceptions to owner",
    ],
  },
  {
    id: "employee",
    role: "Employee",
    badge: "Task-Scoped Access",
    icon: User,
    accentBg: "bg-slate-100",
    accentBorder: "border-black/10",
    accentText: "text-nx-ink",
    summary: "Separate identity with access only to selected day-to-day tasks, schedules, and approved information.",
    capabilities: [
      "Checks assigned bookings or checklists",
      "Own conversation boundaries",
      "No access to payroll or restricted records",
    ],
  },
] as const

const PERMISSION_LAYERS = [
  {
    number: "01",
    title: "Data Permissions",
    icon: Database,
    description:
      "Define what business information each employee may view or reference—keeping payroll, financial summaries, and confidential records restricted to authorized roles.",
    example: "Host sees tonight's reservations; financial reports stay owner-only.",
  },
  {
    number: "02",
    title: "Connector & Tool Permissions",
    icon: Wrench,
    description:
      "Control which connected applications (including Composio-connected tools) and which specific operations each role is permitted to use.",
    example: "Read-only reservation lookup enabled; billing and POS settings disabled.",
  },
  {
    number: "03",
    title: "Action & Approval Permissions",
    icon: CheckCircle2,
    description:
      "Choose which actions staff can complete independently, which require management or owner approval first, and which are blocked entirely.",
    example: "Manager reviews a guest issue; issuing a refund pauses for owner approval.",
  },
] as const

export function NexusTeamAccessSection({
  mode = "full",
  compact = false,
  showHeader = true,
  showCta = true,
}: {
  mode?: "teaser" | "full"
  compact?: boolean
  showHeader?: boolean
  showCta?: boolean
}) {
  const isTeaser = mode === "teaser"

  return (
    <section
      id="team-access"
      className={`${
        compact ? "py-20" : "py-24 sm:py-28"
      } px-6 md:px-12 lg:px-20 border-t border-black/8 bg-white`}
    >
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
        {/* ── HEADER ────────────────────────────────────────────────────────── */}
        {showHeader && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <PixelIcon type="agents" size={34} />
                <Tag>NEXUS EDGE &amp; ENTERPRISE</Tag>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-nx-accent-soft text-nx-accent border border-nx-accent/20 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-nx-accent" aria-hidden="true" />
                  Planned Capability
                </span>
              </div>

              <RevealText className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-nx-ink text-balance">
                {"One business. One AI ecosystem. Your entire team."}
              </RevealText>

              <p className="text-sm sm:text-base text-black/68 leading-relaxed max-w-xl">
                Your business doesn&apos;t run on one person. With{" "}
                <strong className="font-medium text-nx-ink">Nexus Edge and Enterprise</strong>,
                extend AI assistance beyond the business owner to authorized employees—while keeping
                data, tools, and approvals under your control.
              </p>
            </div>

            {showCta && (
              <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
                <Link
                  href={isTeaser ? "/team-access" : "/nexus-edge"}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-nx-accent text-nx-accent-text text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-nx-accent-hover transition-colors shadow-sm"
                >
                  <span>
                    {isTeaser
                      ? "Explore More About Team Access"
                      : "Explore Team Access with Nexus Edge"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <span className="text-[11px] text-black/50">
                  Exclusive to Nexus Edge &amp; Enterprise · In active development
                </span>
              </div>
            )}
          </div>
        )}

        {/* ── VISUAL ARCHITECTURE ILLUSTRATION (NOT A PRODUCT SCREENSHOT) ───── */}
        <div className="rounded-3xl border border-black/8 bg-nx-alt p-5 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center">
                <Users className="w-4 h-4 text-nx-accent" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-nx-ink">
                  Governed Multi-User Architecture
                </h3>
                <p className="text-[11px] text-black/55">
                  One shared business intelligence—scoped individually by role
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white border border-black/8 text-black/55">
              Illustrative Concept · Planned for Edge &amp; Enterprise
            </span>
          </div>

          {/* 3 Role Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ROLE_TIERS.map((tier) => {
              const Icon = tier.icon
              return (
                <div
                  key={tier.id}
                  className="rounded-2xl bg-white border border-black/7 p-5 flex flex-col justify-between gap-4 shadow-2xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center ${tier.accentBg} ${tier.accentBorder}`}
                      >
                        <Icon className={`w-4 h-4 ${tier.accentText}`} aria-hidden="true" />
                      </div>
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${tier.accentBg} ${tier.accentText} ${tier.accentBorder} font-medium`}
                      >
                        {tier.badge}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-base font-medium text-nx-ink">{tier.role}</h4>
                      <p className="text-xs text-black/62 leading-relaxed mt-1">{tier.summary}</p>
                    </div>
                  </div>

                  {!isTeaser && (
                    <ul className="space-y-1.5 pt-3 border-t border-black/6">
                      {tier.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2 text-[11px] text-black/75">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-nx-accent mt-1.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>

          {/* Connector Bridge Indicator */}
          <div className="flex items-center justify-center gap-3 py-0.5" aria-hidden="true">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-black/12 to-nx-accent/30" />
            <span className="px-3 py-1 rounded-full bg-nx-accent-soft border border-nx-accent/25 text-[10px] font-mono uppercase tracking-widest text-nx-accent font-semibold">
              Governed by Individual Permissions
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-black/12 to-nx-accent/30" />
          </div>

          {/* Shared Nexus Core Bar */}
          <div className="rounded-2xl bg-white border border-nx-accent/25 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-xs">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-nx-accent text-nx-accent-text flex items-center justify-center shrink-0 shadow-xs">
                <Layers className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm sm:text-base font-medium text-nx-ink">
                    Nexus Shared Business Intelligence
                  </h4>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-nx-alt border border-black/8 text-black/60">
                    Policy-Enforced
                  </span>
                </div>
                <p className="text-xs text-black/65 leading-relaxed max-w-2xl">
                  {isTeaser
                    ? "Enforced across three permission layers—Data, Connected Tools, and Action Approvals—so every team member sees only what you authorize."
                    : "Your business knowledge, Composio-connected applications, and operational workflows live in one managed environment—while each employee only sees the data, tools, and actions you authorize."}
                </p>
              </div>
            </div>

            {isTeaser ? (
              <Link
                href="/team-access"
                className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-nx-alt border border-black/12 text-xs font-medium text-nx-ink hover:border-black/30 transition-colors self-start lg:self-center"
              >
                <span>See Permission Layers &amp; Examples</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            ) : (
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {["Separate Identities", "Scoped Conversations", "Approval Gates"].map((pill) => (
                  <span
                    key={pill}
                    className="text-[11px] px-3 py-1.5 rounded-full bg-nx-alt border border-black/7 text-nx-ink font-medium"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── THREE PERMISSION LAYERS (FULL MODE ONLY) ──────────────────────── */}
        {!isTeaser && (
          <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <Tag>HOW PERMISSIONS WORK (PLANNED)</Tag>
              <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-nx-ink">
                Three layers of control—enforced by Nexus.
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-black/60 max-w-md leading-relaxed">
              Permissions are designed to be enforced by the Nexus platform itself, not merely by
              asking the AI to follow written instructions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PERMISSION_LAYERS.map((layer) => {
              const Icon = layer.icon
              return (
                <div
                  key={layer.number}
                  className="rounded-2xl bg-nx-alt border border-black/7 p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-xl bg-white border border-black/8 flex items-center justify-center shadow-2xs">
                        <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-black/40">{layer.number}</span>
                    </div>
                    <h4 className="text-base font-medium text-nx-ink">{layer.title}</h4>
                    <p className="text-xs text-black/65 leading-relaxed">{layer.description}</p>
                  </div>

                  <div className="pt-3 border-t border-black/6">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-black/45 block mb-1">
                      Example Rule
                    </span>
                    <p className="text-xs text-nx-ink/80 leading-snug">{layer.example}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Concrete Real-World Example + Cloud vs Edge Clarification */}
          <div className="rounded-2xl bg-nx-accent-soft/65 border border-nx-accent/20 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="w-9 h-9 rounded-xl bg-white border border-nx-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                <Lock className="w-4 h-4 text-nx-accent" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-sm font-medium text-nx-ink">
                  Practical example: A busy restaurant on Nexus Edge
                </h4>
                <p className="text-xs sm:text-sm text-black/75 leading-relaxed">
                  A host can check tonight&apos;s reservations without accessing payroll or sales
                  reports. A manager can review an operational issue and prepare a handover, while
                  issuing a customer refund still requires the owner&apos;s approval.
                </p>
                <p className="text-[11px] text-black/55">
                  Team accounts and role-based permissions are planned exclusively for Nexus Edge
                  and Nexus Enterprise and are currently in development. Nexus Cloud remains a
                  single business-owner account—and you can upgrade anytime as your team grows.
                </p>
              </div>
            </div>

            <Link
              href="/pricing"
              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-black/12 text-xs font-medium text-nx-ink hover:border-black/30 transition-colors self-start lg:self-center"
            >
              <span>Compare Cloud vs. Edge</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
        )}
      </div>
    </section>
  )
}
