"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import { ArrowRight, CheckCircle2, ShieldCheck, UserCheck } from "lucide-react"
import { NEXUS_CREW, NexusCrewMember } from "@/lib/nexus-crew"

const TONE_BADGE: Record<"emerald" | "amber" | "ink", string> = {
  emerald: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
  amber: "bg-amber-50 text-amber-800 border-amber-200/80",
  ink: "bg-nx-alt text-black/75 border-black/10",
}

/**
 * Reusable character avatar container.
 * In Phase A, renders a neutral astronaut-helmet silhouette placeholder.
 * In Phase B, setting `member.imageAssetPath` renders the final artwork automatically.
 */
function CrewAvatar({
  member,
  size = "sm",
  isActive = false,
}: {
  member: NexusCrewMember
  size?: "sm" | "lg"
  isActive?: boolean
}) {
  const dims = size === "lg" ? "w-20 h-20 rounded-2xl" : "w-14 h-14 rounded-xl"

  if (member.imageAssetPath) {
    return (
      <div
        className={`${dims} relative overflow-hidden border bg-white shrink-0 ${
          isActive ? member.accent.ringClass : "border-black/10"
        }`}
      >
        <Image
          src={member.imageAssetPath}
          alt={member.imageAlt}
          fill
          sizes={size === "lg" ? "80px" : "56px"}
          className="object-cover object-top scale-110"
        />
      </div>
    )
  }

  return (
    <div
      className={`${dims} relative flex items-center justify-center border shrink-0 transition-colors ${
        isActive
          ? `${member.accent.softBgClass} ${member.accent.ringClass}`
          : "bg-nx-alt border-black/10"
      }`}
      aria-hidden="true"
    >
      {/* Neutral astronaut-visor silhouette placeholder (no final character art yet) */}
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={size === "lg" ? "w-8 h-8 text-black/45" : "w-5 h-5 text-black/45"}
      >
        <circle cx="16" cy="14" r="8.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10.5" y="10.5" width="11" height="6.5" rx="3.25" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M8.5 26.5C9.8 23.2 12.6 21.5 16 21.5C19.4 21.5 22.2 23.2 23.5 26.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full text-[9px] font-mono font-semibold flex items-center justify-center bg-white border border-black/10 text-black/70 shadow-2xs`}
      >
        {member.index}
      </span>
    </div>
  )
}

export function NexusTeamInfographic() {
  const [activeId, setActiveId] = useState<string>(NEXUS_CREW[0].id)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) return

    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = NEXUS_CREW.findIndex((m) => m.id === prev)
        const nextIdx = (idx + 1) % NEXUS_CREW.length
        return NEXUS_CREW[nextIdx].id
      })
    }, 6000)
    return () => clearInterval(timer)
  }, [isPaused])

  const activeMember = NEXUS_CREW.find((m) => m.id === activeId) || NEXUS_CREW[0]

  const handleSelect = (id: string) => {
    setActiveId(id)
    setIsPaused(true)
  }

  return (
    <div
      className="rounded-3xl border border-black/8 bg-nx-alt overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* ── TOP ROUTING BAR: ONE NEXUS -> SPECIALIST WORKFLOW ───────────────── */}
      <div className="px-5 py-3.5 sm:px-7 bg-white border-b border-black/7 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-nx-alt border border-black/8 whitespace-nowrap shrink-0">
            <span className="w-5 h-5 rounded-full bg-nx-accent text-nx-accent-text text-[11px] font-medium flex items-center justify-center shrink-0">
              1
            </span>
            <span className="text-xs font-medium text-nx-ink">You message one Nexus</span>
            <span className="text-[11px] text-black/55 hidden sm:inline">· WhatsApp, SMS, Voice, Email</span>
          </div>

          <ArrowRight className="w-3.5 h-3.5 text-black/40 shrink-0" aria-hidden="true" />

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-nx-accent-soft border border-blue-200/80 text-nx-ink whitespace-nowrap shrink-0">
            <Image src="/nexus-logo.png" alt="" width={16} height={16} className="object-contain shrink-0" />
            <span className="font-pixel text-[11px] tracking-widest">NEXUS CORE</span>
            <span className="text-[11px] text-black/60 hidden xl:inline">· Routes to workflow</span>
          </div>

          <ArrowRight className="w-3.5 h-3.5 text-black/40 shrink-0" aria-hidden="true" />

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-900 whitespace-nowrap shrink-0">
            <span className={`w-2 h-2 rounded-full shrink-0 ${activeMember.accent.dotClass}`} aria-hidden="true" />
            <span className="text-xs font-medium">{activeMember.roleName}</span>
          </div>
        </div>

        <span className="text-[10px] font-mono uppercase tracking-widest text-black/50">
          Nexus Crew · 7 Specialized Workflows
        </span>
      </div>

      {/* ── MAIN INTERACTIVE BODY ───────────────────────────────────────────── */}
      <div className="p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* MOBILE SELECTOR: Horizontal scrollable Nexus Crew strip (< lg) */}
        <div className="lg:hidden space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-black/55">
              Select a Nexus Crew Role
            </span>
            <span className="text-[11px] text-black/45">Swipe →</span>
          </div>
          <div
            className="flex gap-2.5 overflow-x-auto pb-2 snap-x snap-mandatory"
            role="tablist"
            aria-label="Nexus Crew Roles"
          >
            {NEXUS_CREW.map((member) => {
              const isSelected = member.id === activeMember.id
              return (
                <button
                  key={member.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(member.id)}
                  className={`snap-start shrink-0 min-w-[235px] max-w-[255px] min-h-[44px] p-2.5 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? `bg-white shadow-sm ring-2 ${member.accent.ringClass}`
                      : "bg-white/75 border-black/7 hover:bg-white"
                  }`}
                >
                  <CrewAvatar member={member} size="sm" isActive={isSelected} />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-nx-ink leading-tight">{member.roleName}</div>
                    <div className="text-[10px] font-mono text-black/50 truncate mt-0.5">{member.crewTitle}</div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* DESKTOP LEFT: Nexus Crew Selection Grid (5 cols) */}
        <div className="hidden lg:block lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-black/55 font-medium">
              Nexus Crew Roles
            </span>
            <span className="text-[11px] text-black/45">Select a role to preview</span>
          </div>

          <div
            className="grid grid-cols-1 xl:grid-cols-2 gap-2.5"
            role="tablist"
            aria-label="Nexus Crew Roles"
          >
            {NEXUS_CREW.map((member) => {
              const isSelected = member.id === activeMember.id
              return (
                <button
                  key={member.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(member.id)}
                  className={`group p-3 rounded-2xl border text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-nx-accent ${
                    isSelected
                      ? `bg-white shadow-sm ring-2 ${member.accent.ringClass}`
                      : "bg-white/75 border-black/7 hover:bg-white hover:border-black/15"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CrewAvatar member={member} size="sm" isActive={isSelected} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-medium text-nx-ink leading-tight">
                        {member.roleName}
                      </div>
                      <div className="text-[10px] font-mono text-black/50 mt-0.5 truncate">
                        {member.crewTitle}
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-black/65 leading-snug mt-2 line-clamp-2">
                    {member.benefitStatement}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* RIGHT (and beneath selector on mobile): Interactive Business Scenario (7 cols) */}
        <div
          className="lg:col-span-7 rounded-2xl bg-white border border-black/8 shadow-xs overflow-hidden"
          role="tabpanel"
          aria-label={`${activeMember.roleName} scenario`}
        >
          {/* Scenario Header */}
          <div className="p-5 sm:p-6 border-b border-black/6 bg-nx-alt/50 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <CrewAvatar member={activeMember} size="lg" isActive />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base sm:text-lg font-medium text-nx-ink">
                    {activeMember.roleName}
                  </h3>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${activeMember.accent.badgeClass}`}
                  >
                    {activeMember.crewTitle}
                  </span>
                </div>
                <p className="text-xs text-black/60 mt-0.5">
                  {activeMember.scenario.workflowTitle} · {activeMember.scenario.workflowSubtitle}
                </p>
              </div>
            </div>

            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white text-black/65 border border-black/10 shrink-0">
              Illustrative Workflow
            </span>
          </div>

          {/* Message Thread */}
          <div className="p-5 sm:p-6 space-y-4">
            <div className="space-y-3">
              {/* Owner Request */}
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-mono text-black/45 mb-1">
                  Business Owner · {activeMember.scenario.channel}
                </span>
                <div className="max-w-lg rounded-2xl rounded-tr-sm bg-nx-accent text-nx-accent-text px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-2xs">
                  {activeMember.scenario.ownerRequest}
                </div>
              </div>

              {/* Nexus Proposed Response */}
              <div className="flex flex-col items-start">
                <span className="text-[10px] font-mono text-black/45 mb-1">
                  Nexus Assistant · Routed to {activeMember.roleName}
                </span>
                <div className="max-w-xl rounded-2xl rounded-tl-sm bg-nx-alt border border-black/7 text-nx-ink px-4 py-3 text-xs sm:text-sm leading-relaxed">
                  {activeMember.scenario.nexusResponse}
                </div>
              </div>
            </div>

            {/* Workflow Outcomes */}
            <div className="pt-2 space-y-2.5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-black/50">
                Resulting Workflow &amp; Example Outcomes
              </div>
              <div className="space-y-2">
                {activeMember.scenario.outcomes.map((item) => (
                  <div
                    key={item.label}
                    className="p-3.5 rounded-xl bg-nx-alt/70 border border-black/6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-nx-ink flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </div>
                      <div className="text-[11px] text-black/60 mt-0.5 pl-5">{item.detail}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 pl-5 sm:pl-0">
                      <span className="text-xs font-mono font-medium text-nx-ink">{item.value}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${TONE_BADGE[item.tone]}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Approval / Governance Step */}
            <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex items-start gap-2.5">
              {activeMember.scenario.requiresApproval ? (
                <UserCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div className="text-xs text-emerald-950 leading-relaxed">
                <span className="font-medium">
                  {activeMember.scenario.requiresApproval ? "Owner Approval Step: " : "Read-Only Summary: "}
                </span>
                {activeMember.scenario.approvalStep}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
