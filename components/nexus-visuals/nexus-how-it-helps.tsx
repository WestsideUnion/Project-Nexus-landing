"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Calendar,
  Check,
  Layers,
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  Star,
} from "lucide-react"
import {
  WhatsAppIcon,
  GoogleBusinessIcon,
  SquarePosIcon,
  GoogleCalendarIcon,
} from "@/components/nexus-icons/nexus-icons"
import { QuickBooksIcon } from "@/components/nexus-icons/app-logo"

function useSectionMotion() {
  const ref = useRef<HTMLDivElement>(null)
  const [hasEntered, setHasEntered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncMotion = () => setReducedMotion(mq.matches)
    syncMotion()
    mq.addEventListener("change", syncMotion)
    return () => mq.removeEventListener("change", syncMotion)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setHasEntered(true)
      setIsVisible(true)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
        if (entry.isIntersecting) {
          setHasEntered(true)
        }
      },
      { threshold: 0.12, rootMargin: "40px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, hasEntered: hasEntered || reducedMotion, isPlaying: isVisible && !reducedMotion, reducedMotion }
}

/* ── CARD 01 VISUAL: 6 APPS -> 1 BRIEF ──────────────────────────────────── */
function AppsToBriefVisual({ isPlaying, reducedMotion }: { isPlaying: boolean; reducedMotion: boolean }) {
  const [tick, setTick] = useState(reducedMotion ? 5 : 0)

  useEffect(() => {
    if (reducedMotion) {
      setTick(5)
      return
    }
    if (!isPlaying) return
    const timer = setInterval(() => {
      setTick((prev) => (prev + 1) % 10)
    }, 650)
    return () => clearInterval(timer)
  }, [isPlaying, reducedMotion])

  const connectedCount = reducedMotion
    ? 4
    : tick >= 9
    ? 0
    : Math.min(4, tick)

  const bookingsCount = connectedCount === 0 ? 0 : connectedCount === 1 ? 5 : connectedCount === 2 ? 10 : 14
  const isSynced = connectedCount === 4

  const apps = [
    { Icon: SquarePosIcon, label: "Square" },
    { Icon: GoogleCalendarIcon, label: "Calendar" },
    { Icon: QuickBooksIcon, label: "Books" },
    { Icon: GoogleBusinessIcon, label: "Reviews" },
  ]

  return (
    <div className="mb-6 bg-nx-alt rounded-xl p-4 h-44 overflow-hidden relative border border-black/6 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-black/60">
          6 Apps → 1 Brief
        </span>
        <span
          className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border font-medium transition-colors duration-300 tabular-nums ${
            isSynced
              ? "bg-emerald-50 text-emerald-800 border-emerald-200/80"
              : "bg-white text-black/65 border-black/10"
          }`}
        >
          {isSynced ? "Auto-Synced" : `${connectedCount}/4 synced`}
        </span>
      </div>

      <div className="flex items-center justify-between gap-1.5 sm:gap-2.5 my-auto">
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 shrink-0">
          {apps.map(({ Icon, label }, idx) => {
            const active = idx < connectedCount
            return (
              <div
                key={label}
                className={`relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white border flex items-center justify-center transition-all duration-300 ${
                  active
                    ? "border-emerald-300 shadow-xs scale-[1.03]"
                    : "border-black/8 opacity-75"
                }`}
                title={label}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                <span
                  aria-hidden="true"
                  className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-white transition-colors duration-300 ${
                    active ? "bg-emerald-500" : "bg-slate-300"
                  }`}
                />
              </div>
            )
          })}
        </div>

        <ArrowRight
          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-colors duration-300 ${
            connectedCount > 0 ? "text-emerald-600" : "text-black/30"
          }`}
          aria-hidden="true"
        />

        <div
          className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white border flex items-center justify-center shrink-0 transition-all duration-300 ${
            connectedCount > 0
              ? "border-emerald-300 shadow-xs scale-[1.03]"
              : "border-black/8 opacity-75"
          }`}
          title="Nexus"
        >
          <Image src="/nexus-logo.svg" alt="Nexus" width={22} height={22} className="object-contain" />
          <span
            aria-hidden="true"
            className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-white transition-colors duration-300 ${
              connectedCount > 0 ? "bg-emerald-500" : "bg-slate-300"
            }`}
          />
        </div>

        <ArrowRight
          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-colors duration-300 ${
            isSynced ? "text-emerald-600" : "text-black/30"
          }`}
          aria-hidden="true"
        />

        <div className="flex-1 min-w-0 rounded-xl bg-white border border-black/8 shadow-2xs p-2.5 sm:p-3 space-y-1">
          <div className="font-mono text-[10px] text-emerald-700 font-medium flex items-center gap-1.5">
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                isSynced ? "bg-emerald-500 animate-pulse" : "bg-emerald-400/70"
              }`}
              aria-hidden="true"
            />
            <span className="truncate">8:00 AM Brief</span>
          </div>
          <div className="text-xs sm:text-sm font-semibold text-nx-ink truncate tabular-nums">
            {bookingsCount} Bookings
          </div>
          <div className="text-[11px] text-black/60 truncate tabular-nums">
            {connectedCount >= 3 ? "3 Quotes · 2 Reviews" : "Pulling updates..."}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── CARD 02 VISUAL: FOLLOW-UPS DRAFTED FOR YOUR TAP ────────────────────── */
function FollowUpsDraftVisual({ isPlaying, reducedMotion }: { isPlaying: boolean; reducedMotion: boolean }) {
  const [step, setStep] = useState(reducedMotion ? 3 : 0)

  useEffect(() => {
    if (reducedMotion) {
      setStep(3)
      return
    }
    if (!isPlaying) return
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 7)
    }, 800)
    return () => clearInterval(timer)
  }, [isPlaying, reducedMotion])

  const showFirst = reducedMotion || step >= 1
  const showSecond = reducedMotion || step >= 2
  const isApproved = !reducedMotion && step >= 4

  return (
    <div className="mb-6 bg-nx-alt rounded-xl p-4 h-44 overflow-hidden relative border border-black/6 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-black/60 truncate">
          Ready For Tap
        </span>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
          <span className="text-[11px] font-medium text-black/60">24/7</span>
        </div>
      </div>

      <div className="space-y-1.5 my-auto">
        <div
          className={`px-2.5 py-2 rounded-xl bg-white border border-black/8 flex items-center justify-between gap-1.5 transition-all duration-500 ${
            showFirst ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <GoogleBusinessIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[11px] font-medium text-nx-ink truncate">Review reply</span>
          </div>
          <div className="flex items-center gap-0.5 text-amber-500 shrink-0" aria-label="5 stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            ))}
          </div>
        </div>

        <div
          className={`px-2.5 py-2 rounded-xl bg-white border border-black/8 flex items-center justify-between gap-1.5 transition-all duration-500 ${
            showSecond ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[11px] font-medium text-nx-ink truncate">Quote #104</span>
          </div>
          <span
            className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md border shrink-0 transition-colors duration-300 ${
              isApproved
                ? "text-emerald-800 bg-emerald-50 border-emerald-200/80"
                : "text-black/65 bg-nx-alt border-black/8"
            }`}
          >
            {isApproved ? "Sent" : "Ready"}
          </span>
        </div>
      </div>

      <div
        className={`px-3 py-1.5 rounded-xl flex items-center justify-between gap-2 text-[11px] transition-colors duration-500 ${
          isApproved ? "bg-emerald-600 text-white" : "bg-nx-accent text-nx-accent-text"
        }`}
      >
        <span className="inline-flex items-center gap-1.5 font-medium truncate">
          <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span className="truncate">{isApproved ? "Approved & sent" : "Approve both · 1 tap"}</span>
        </span>
        <span className="font-mono text-[10px] text-white/75 shrink-0">SMS</span>
      </div>
    </div>
  )
}

/* ── CARD 03 VISUAL: VOICE CALL AGENT (INBOUND & OUTBOUND) ──────────────── */
function VoiceCallAgentVisual({ isPlaying, reducedMotion }: { isPlaying: boolean; reducedMotion: boolean }) {
  const [tick, setTick] = useState(reducedMotion ? 4 : 0)

  useEffect(() => {
    if (reducedMotion) {
      setTick(4)
      return
    }
    if (!isPlaying) return
    const timer = setInterval(() => {
      setTick((prev) => (prev + 1) % 12)
    }, 750)
    return () => clearInterval(timer)
  }, [isPlaying, reducedMotion])

  const isOutbound = !reducedMotion && tick >= 6
  const sceneStep = reducedMotion ? 4 : tick % 6
  const isRinging = !reducedMotion && sceneStep <= 1
  const isSpeaking = !reducedMotion && sceneStep >= 2 && sceneStep <= 3
  const showOutcome = reducedMotion || sceneStep >= 4
  const callsCount = reducedMotion ? 14 : tick < 2 ? 12 : tick < 8 ? 13 : 14

  const waveHeights = ["h-2.5", "h-4", "h-5", "h-3.5", "h-2.5"]
  const waveDelays = ["0ms", "150ms", "300ms", "150ms", "0ms"]

  return (
    <div className="mb-6 bg-nx-alt rounded-xl p-4 h-44 overflow-hidden relative border border-black/6 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-full border font-medium transition-colors duration-300 ${
            isOutbound
              ? "bg-nx-accent-soft text-nx-accent border-blue-200/80"
              : "bg-emerald-50 text-emerald-800 border-emerald-200/80"
          }`}
        >
          {isOutbound ? (
            <PhoneOutgoing className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
          ) : (
            <PhoneIncoming className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
          )}
          {isOutbound ? "Outbound" : "Inbound"}
        </span>
        <span className="font-mono text-[11px] text-black/60 font-medium tabular-nums">
          Calls: {callsCount}
        </span>
      </div>

      <div className="flex flex-col items-center justify-center gap-2 my-auto">
        <div className="relative flex items-center justify-center">
          {isRinging && (
            <span
              aria-hidden="true"
              className={`absolute inset-0 rounded-full animate-voice-ring ${
                isOutbound ? "bg-nx-accent/40" : "bg-emerald-500/40"
              }`}
            />
          )}
          <div
            className={`relative w-11 h-11 rounded-full flex items-center justify-center text-white shadow-sm transition-colors duration-300 ${
              isOutbound ? "bg-nx-accent" : "bg-emerald-500"
            }`}
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 min-h-[20px]">
          {isSpeaking && (
            <div className="flex items-center gap-0.5 h-5" aria-hidden="true">
              {waveHeights.map((h, i) => (
                <span
                  key={i}
                  className={`w-0.5 rounded-full animate-voice-wave ${h} ${
                    isOutbound ? "bg-nx-accent" : "bg-emerald-600"
                  }`}
                  style={{ animationDelay: waveDelays[i] }}
                />
              ))}
            </div>
          )}
          <span className="text-[11px] font-medium text-nx-ink text-center truncate">
            {isOutbound
              ? isRinging
                ? "Calling Sarah M..."
                : "Quote #104 follow-up"
              : isRinging
              ? "Incoming call..."
              : "Call answered · 0:24"}
          </span>
        </div>
      </div>

      <div
        className={`px-2.5 py-1 rounded-lg bg-white border border-black/8 text-[10px] font-mono text-black/70 text-center truncate transition-all duration-300 ${
          showOutcome ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
        }`}
      >
        {isOutbound ? "Interested → Callback set" : "Booked → Thu 2:00 PM"}
      </div>
    </div>
  )
}

/* ── CARD 04 VISUAL: EVERY SHIFT ON THE SAME PAGE ───────────────────────── */
function DailyOperationsVisual({ isPlaying, reducedMotion }: { isPlaying: boolean; reducedMotion: boolean }) {
  const [tick, setTick] = useState(reducedMotion ? 7 : 0)

  useEffect(() => {
    if (reducedMotion) {
      setTick(7)
      return
    }
    if (!isPlaying) return
    const timer = setInterval(() => {
      setTick((prev) => (prev + 1) % 10)
    }, 600)
    return () => clearInterval(timer)
  }, [isPlaying, reducedMotion])

  const getPct = (startTick: number) => {
    if (reducedMotion) return 100
    if (tick >= 9) return 0
    const delta = tick - startTick
    if (delta <= 0) return 0
    if (delta === 1) return 55
    return 100
  }

  const rows = [
    { label: "Opening checklist", time: "8:15 AM", pct: getPct(0) },
    { label: "Afternoon shift handoff", time: "Synced", pct: getPct(1) },
    { label: "Supplier delivery check", time: "9:30 AM", pct: getPct(2) },
  ]

  const doneCount = rows.filter((r) => r.pct === 100).length

  return (
    <div className="mb-6 bg-nx-alt rounded-xl p-4 h-44 overflow-hidden relative border border-black/6 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-black/60">
          Daily Operations
        </span>
        <span className="font-mono text-[11px] font-medium text-emerald-800 tabular-nums">
          {doneCount} / 3 On Track
        </span>
      </div>

      <div className="space-y-2.5 my-auto">
        {rows.map((row) => {
          const isComplete = row.pct === 100
          return (
            <div key={row.label} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-1.5 font-medium text-nx-ink truncate">
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      isComplete ? "bg-emerald-600 text-white" : "bg-black/10 text-transparent"
                    }`}
                  >
                    <Check className="w-2.5 h-2.5" aria-hidden="true" />
                  </span>
                  <span className="truncate">{row.label}</span>
                </span>
                <span className="font-mono text-[11px] text-black/60 shrink-0 tabular-nums">
                  {isComplete ? row.time : `${row.pct}%`}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-black/8 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isComplete ? "bg-emerald-500" : "bg-nx-accent"
                  }`}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ── CARD 05 VISUAL: START YOUR SETUP (CTA) ─────────────────────────────── */
function StartSetupVisual({ hasEntered }: { hasEntered: boolean }) {
  return (
    <div className="mb-6 bg-nx-alt rounded-xl p-4 h-44 overflow-hidden relative border border-black/6 flex items-center justify-center gap-3">
      <Link
        href="/pricing"
        className={`flex-1 min-w-0 h-full max-h-[124px] bg-white p-3.5 rounded-xl shadow-xs border border-black/8 flex flex-col items-center justify-center gap-2 transition-all duration-700 hover:border-nx-accent/50 hover:shadow-md group/plan ${
          hasEntered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
        }`}
      >
        <div className="w-9 h-9 shrink-0 rounded-full bg-nx-accent-soft text-nx-accent flex items-center justify-center group-hover/plan:bg-nx-accent group-hover/plan:text-nx-accent-text transition-colors duration-300">
          <Layers className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="text-center space-y-0.5 min-w-0">
          <span className="block text-xs font-semibold text-nx-ink group-hover/plan:text-nx-accent transition-colors truncate">
            Explore Nexus Plans
          </span>
          <span className="block text-[10px] text-black/55 truncate">
            Cloud, Edge &amp; add-ons
          </span>
        </div>
      </Link>

      <a
        href="#contact"
        className={`flex-1 min-w-0 h-full max-h-[124px] bg-white p-3.5 rounded-xl shadow-xs border border-black/8 flex flex-col items-center justify-center gap-2 transition-all duration-700 delay-100 hover:border-emerald-400 hover:shadow-md group/custom ${
          hasEntered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
        }`}
      >
        <div className="w-9 h-9 shrink-0 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover/custom:bg-emerald-600 group-hover/custom:text-white transition-colors duration-300">
          <Calendar className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="text-center space-y-0.5 min-w-0">
          <span className="block text-xs font-semibold text-nx-ink group-hover/custom:text-emerald-700 transition-colors truncate">
            Book a Consultation
          </span>
          <span className="block text-[10px] text-black/55 truncate">
            Tailored to your workflow
          </span>
        </div>
      </a>
    </div>
  )
}

export function NexusHowItHelps() {
  const { ref, hasEntered, isPlaying, reducedMotion } = useSectionMotion()

  const cardShell =
    "bg-white rounded-2xl p-6 sm:p-8 h-full shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-200/90 hover:border-slate-300 flex flex-col justify-between"

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 transition-all duration-1000 ${
        hasEntered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* ── CARD 01: SCATTERED APPS -> ONE DAILY VIEW ──────────────────────── */}
      <div className="group transition-all duration-700 md:col-span-2">
        <div className={cardShell}>
          <AppsToBriefVisual isPlaying={isPlaying} reducedMotion={reducedMotion} />
          <div>
            <h3 className="text-xl sm:text-2xl font-medium text-nx-ink tracking-tight mb-2.5 group-hover:text-black/80 transition-colors duration-300">
              One view instead of six tabs
            </h3>
            <p className="text-black/65 text-sm sm:text-base leading-relaxed">
              Your POS, calendar, inbox, and reviews pulled into one calm morning summary so you see what needs attention without digging through six apps.
            </p>
          </div>
        </div>
      </div>

      {/* ── CARD 02: REPETITIVE FOLLOW-UPS -> 1-TAP APPROVAL ───────────────── */}
      <div className="group transition-all duration-700">
        <div className={cardShell}>
          <FollowUpsDraftVisual isPlaying={isPlaying} reducedMotion={reducedMotion} />
          <div>
            <h3 className="text-xl sm:text-2xl font-medium text-nx-ink tracking-tight mb-2.5 group-hover:text-black/80 transition-colors duration-300">
              Follow-ups drafted for your tap
            </h3>
            <p className="text-black/65 text-sm sm:text-base leading-relaxed">
              Quotes, customer inquiries, and review responses prepared in your brand voice across WhatsApp, SMS, and email—you just tap approve.
            </p>
          </div>
        </div>
      </div>

      {/* ── CARD 03: AUTONOMOUS VOICE CALL AGENT (INBOUND & OUTBOUND) ──────── */}
      <div className="group transition-all duration-700">
        <div className={cardShell}>
          <VoiceCallAgentVisual isPlaying={isPlaying} reducedMotion={reducedMotion} />
          <div>
            <h3 className="text-xl sm:text-2xl font-medium text-nx-ink tracking-tight mb-2.5 group-hover:text-black/80 transition-colors duration-300">
              Answers and makes calls for you
            </h3>
            <p className="text-black/65 text-sm sm:text-base leading-relaxed">
              A missed call shouldn&apos;t mean a missed customer. Nexus answers inbound calls, places outbound follow-up and sales calls, and logs the next step.
            </p>
          </div>
        </div>
      </div>

      {/* ── CARD 04: DAILY CHECKLISTS & TEAM HANDOFFS ──────────────────────── */}
      <div className="group transition-all duration-700 md:col-span-2">
        <div className={cardShell}>
          <DailyOperationsVisual isPlaying={isPlaying} reducedMotion={reducedMotion} />
          <div>
            <h3 className="text-xl sm:text-2xl font-medium text-nx-ink tracking-tight mb-2.5 group-hover:text-black/80 transition-colors duration-300">
              Every shift on the same page
            </h3>
            <p className="text-black/65 text-sm sm:text-base leading-relaxed">
              Recurring checklists, shift handoffs, and supplier deliveries tracked automatically in real time so your team knows what&apos;s done and what&apos;s next.
            </p>
          </div>
        </div>
      </div>

      {/* ── CARD 05: START YOUR SETUP (CTA) ────────────────────────────────── */}
      <div className="group transition-all duration-700 md:col-span-2">
        <div className={cardShell}>
          <StartSetupVisual hasEntered={hasEntered} />
          <div>
            <h3 className="text-xl sm:text-2xl font-medium text-nx-ink tracking-tight mb-2.5 group-hover:text-black/80 transition-colors duration-300">
              Start your setup
            </h3>
            <p className="text-black/65 text-sm sm:text-base leading-relaxed">
              Choose the path that fits your business: explore ready-to-deploy Nexus plans or talk with Westside Union to tailor workflows around your team.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
