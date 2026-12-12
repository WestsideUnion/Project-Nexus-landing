"use client"

import React from "react"
import Image from "next/image"
import {
  ArrowRight,
  Bot,
  BookOpen,
  Building2,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  FileText,
  KeyRound,
  Layers,
  MessageSquare,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react"

/* ───────────────────── VISUAL A: NEXUS RESEARCH AI (4B + 753B) ───────────────────── */

export function NexusResearchAiVisual() {
  return (
    <div
      className="rounded-3xl bg-nx-alt border border-black/8 p-5 sm:p-8 shadow-xs space-y-5"
      role="region"
      aria-label="Nexus Research AI architecture showing 4B local intelligence on Nexus Bot working together with 753B remote advanced intelligence"
    >
      <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
        {/* Left: 4B Local Intelligence on Nexus Bot */}
        <div className="lg:col-span-4 rounded-2xl bg-white border border-black/7 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-2xs">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="w-10 h-10 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-nx-accent" aria-hidden="true" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-nx-accent-soft text-nx-accent border border-nx-accent/20 font-semibold">
                4B — Local Intelligence
              </span>
            </div>

            <div>
              <h3 className="text-base font-medium text-nx-ink">Nexus Bot (On-Device)</h3>
              <p className="text-xs text-black/65 leading-relaxed mt-1">
                Compact 4-billion-parameter model running locally on Nexus Bot for responsive local
                AI tasks.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-black/6 text-[11px] text-black/60 leading-snug">
            Local robot motion and emergency safety remain independent of AI-model availability.
          </div>
        </div>

        {/* Center Bridge: Working Together via Orchestrator */}
        <div className="lg:col-span-3 flex flex-col items-center justify-center py-2 lg:py-0">
          <div className="w-full rounded-2xl bg-nx-accent-soft/70 border border-nx-accent/25 p-4 text-center space-y-2">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-nx-accent text-nx-accent-text shadow-xs mx-auto">
              <Cpu className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="text-xs font-semibold text-nx-accent uppercase tracking-wider font-mono">
              Working Together
            </div>
            <p className="text-[11px] text-black/68 leading-snug">
              Coordinated in parallel by the Nexus AI Orchestrator according to task complexity.
            </p>
          </div>
        </div>

        {/* Right: 753B Advanced Remote Intelligence */}
        <div className="lg:col-span-4 rounded-2xl bg-white border border-nx-accent/25 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-2xs">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shrink-0">
                <Cloud className="w-5 h-5 text-emerald-700" aria-hidden="true" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-semibold">
                753B — Advanced Intelligence
              </span>
            </div>

            <div>
              <h3 className="text-base font-medium text-nx-ink">
                Nexus Research AI (Remote Compute)
              </h3>
              <p className="text-xs text-black/65 leading-relaxed mt-1">
                Larger 753-billion-parameter configuration for complex reasoning and advanced
                industry-specific tasks.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-black/6 text-[11px] text-black/60 leading-snug">
            Hosted on remote infrastructure—not physically installed inside Nexus Bot hardware.
          </div>
        </div>
      </div>

      <p className="text-[11px] text-black/50 text-center">
        Conceptual diagram illustrating how local 4B intelligence and remote 753B intelligence work
        together across the Nexus ecosystem.
      </p>
    </div>
  )
}

/* ───────────────────── VISUAL B: HYBRID AI ORCHESTRATION ───────────────────── */

export function NexusOrchestratorVisual() {
  return (
    <div
      className="rounded-3xl bg-white border border-black/8 p-5 sm:p-8 shadow-xs space-y-6"
      role="region"
      aria-label="Hybrid AI orchestration flow from business request through Nexus AI Orchestrator to selected intelligence and business result, with optional Bring Your Own API path"
    >
      {/* Main 4-stage flow */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3.5 items-stretch">
        {/* 1. Business Request */}
        <div className="rounded-2xl bg-nx-alt border border-black/7 p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-white border border-black/8 flex items-center justify-center shadow-2xs">
              <MessageSquare className="w-4 h-4 text-nx-accent" aria-hidden="true" />
            </div>
            <span className="text-[10px] font-mono text-black/40">01</span>
          </div>
          <div>
            <h3 className="text-sm font-medium text-nx-ink">Business Request</h3>
            <p className="text-xs text-black/62 mt-1 leading-relaxed">
              Owner or authorized staff asks Nexus for help in everyday language.
            </p>
          </div>
        </div>

        {/* 2. Nexus AI Orchestrator */}
        <div className="rounded-2xl bg-nx-accent-soft/75 border border-nx-accent/30 p-5 flex flex-col justify-between gap-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-nx-accent text-nx-accent-text flex items-center justify-center shadow-2xs">
              <Cpu className="w-4 h-4" aria-hidden="true" />
            </div>
            <span className="text-[10px] font-mono text-nx-accent font-semibold">02</span>
          </div>
          <div>
            <h3 className="text-sm font-medium text-nx-ink">Nexus AI Orchestrator</h3>
            <p className="text-xs text-black/70 mt-1 leading-relaxed">
              Checks permissions and picks the right intelligence for the task, privacy rule, and
              budget.
            </p>
          </div>
        </div>

        {/* 3. Selected AI Intelligence */}
        <div className="rounded-2xl bg-nx-alt border border-black/7 p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-white border border-black/8 flex items-center justify-center shadow-2xs">
              <Sparkles className="w-4 h-4 text-nx-accent" aria-hidden="true" />
            </div>
            <span className="text-[10px] font-mono text-black/40">03</span>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-nx-ink">Selected AI Intelligence</h3>
            <div className="flex flex-wrap gap-1.5">
              {["Nexus Research AI", "OpenAI", "Anthropic", "Google", "xAI"].map((pill) => (
                <span
                  key={pill}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-black/8 text-nx-ink font-medium"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Business Result */}
        <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow-2xs">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <span className="text-[10px] font-mono text-emerald-800 font-semibold">04</span>
          </div>
          <div>
            <h3 className="text-sm font-medium text-nx-ink">Business Result</h3>
            <p className="text-xs text-black/70 mt-1 leading-relaxed">
              Clear answer, draft, or authorized action—with sensitive steps waiting for approval.
            </p>
          </div>
        </div>
      </div>

      {/* Optional Secondary Path: Bring Your Own API */}
      <div
        id="byo-api"
        className="rounded-2xl bg-nx-alt border border-dashed border-nx-accent/35 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 scroll-mt-28"
      >
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-white border border-nx-accent/25 flex items-center justify-center shrink-0 mt-0.5">
            <KeyRound className="w-4 h-4 text-nx-accent" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs sm:text-sm font-medium text-nx-ink">
                Optional Path: Bring Your Own AI API
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-black/8 text-black/55">
                Optional
              </span>
            </div>
            <p className="text-xs text-black/65 leading-relaxed max-w-2xl">
              Connect supported provider API credentials you already maintain (such as OpenAI or
              Anthropic) into the same Nexus workflow—no external API key is needed to start.
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-nx-accent shrink-0 self-start md:self-center">
          <span>Connects into Orchestrator</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

/* ───────────────────── VISUAL C: PRIVATE BUSINESS KNOWLEDGE ───────────────────── */

export function NexusKnowledgePrivacyVisual() {
  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      role="region"
      aria-label="Comparison between Nexus Industry Knowledge Library and Your Private Business Data Library"
    >
      {/* Left Card: Nexus Industry Knowledge */}
      <div className="rounded-3xl bg-white border border-emerald-200/80 p-6 sm:p-7 shadow-xs flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-semibold">
              Available — Edge &amp; Enterprise
            </span>
          </div>

          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-800/80 block font-semibold">
              MAINTAINED BY NEXUS RESEARCH
            </span>
            <h3 className="text-xl font-medium text-nx-ink mt-1">Nexus Industry Knowledge</h3>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed mt-1.5">
              Ready-to-use industry reference collections maintained and continuously expanded—updated
              independently of AI-model retraining.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            {[
              { label: "Tax & Accounting", icon: Building2 },
              { label: "Legal & Compliance", icon: Scale },
              { label: "Human Resources", icon: Users },
              { label: "Industry Operations", icon: Layers },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="p-3 rounded-xl bg-nx-alt border border-black/6 flex items-center gap-2.5"
                >
                  <Icon className="w-4 h-4 text-nx-accent shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium text-nx-ink">{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-black/6 text-[11px] text-black/55 leading-relaxed">
          Available exclusively on Edge and Enterprise. Individual collections vary by jurisdiction,
          coverage, and update schedule—assisting research and preparation rather than replacing
          licensed legal, tax, or clinical professionals.
        </div>
      </div>

      {/* Right Card: Your Private Business Library (On-Site) */}
      <div
        id="private-data-library"
        className="rounded-3xl bg-white border border-nx-accent/30 p-6 sm:p-7 shadow-xs flex flex-col justify-between gap-6 scroll-mt-28"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="w-10 h-10 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center shrink-0">
              <Server className="w-5 h-5 text-nx-accent" aria-hidden="true" />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-nx-accent-soft text-nx-accent border border-nx-accent/20 font-medium">
              Optional · Edge &amp; Enterprise
            </span>
          </div>

          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-nx-accent/80 block font-semibold">
              SEPARATE CUSTOMER-OWNED ENVIRONMENT
            </span>
            <h3 className="text-xl font-medium text-nx-ink mt-1">
              Nexus Private Data Library
            </h3>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed mt-1.5">
              Store and retrieve confidential company documents, procedures, and internal knowledge
              inside your approved on-site environment.
            </p>
          </div>

          {/* Visual Control Architecture (No generic padlock substitute) */}
          <div className="rounded-2xl bg-nx-alt border border-black/6 p-4 space-y-2.5">
            <div className="flex items-start gap-2.5">
              <Database className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs text-nx-ink">
                <span className="font-medium">Local storage &amp; retrieval</span>
                <span className="text-black/60 block text-[11px]">
                  Approved files stay on-site rather than routinely sent to external providers;
                  serves supported local workflows even if internet drops.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 pt-2 border-t border-black/5">
              <Users className="w-4 h-4 text-nx-accent shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs text-nx-ink">
                <span className="font-medium">Authorized employee access</span>
                <span className="text-black/60 block text-[11px]">
                  Separate ownership, retention, and role-based access rules per staff member.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 pt-2 border-t border-black/5">
              <ShieldCheck className="w-4 h-4 text-black/65 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs text-nx-ink">
                <span className="font-medium">Policy-gated external AI (optional)</span>
                <span className="text-black/60 block text-[11px]">
                  Any disclosure to external AI models requires explicit data-access approval.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-black/6 flex items-start gap-2 text-[11px] text-black/55 leading-relaxed">
          <FileText className="w-3.5 h-3.5 text-black/40 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Optional deployment configuration on Edge &amp; Enterprise. Standard hosted Edge does
            not require on-site equipment, and a private data library does not automatically mean
            fully offline AI inference.
          </span>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────── VISUAL D: AI AGENT COLLABORATION ───────────────────── */

interface ExternalAgentNode {
  id: string
  name: string
  vendor: string
  logoSrc: string
  logoAlt: string
  status: "verified" | "planned"
  statusLabel: string
  mechanism: string
}

const EXTERNAL_AGENTS: ExternalAgentNode[] = [
  {
    id: "dots",
    name: "OpenAI Dots",
    vendor: "OpenAI",
    logoSrc: "/logos/openai.svg",
    logoAlt: "OpenAI official logo",
    status: "planned",
    statusLabel: "Planned",
    mechanism: "Authorized channel or connector handoff when supported",
  },
  {
    id: "duet",
    name: "Claude Duet",
    vendor: "Anthropic",
    logoSrc: "/logos/claude.svg",
    logoAlt: "Claude official logo",
    status: "planned",
    statusLabel: "Planned",
    mechanism: "Authorized workspace or API handoff when supported",
  },
  {
    id: "muse",
    name: "Meta Muse",
    vendor: "Meta",
    logoSrc: "/logos/meta.svg",
    logoAlt: "Meta official logo",
    status: "planned",
    statusLabel: "Planned",
    mechanism: "Authorized creative & marketing workflow handoff",
  },
  {
    id: "grok",
    name: "Grok Bot",
    vendor: "xAI",
    logoSrc: "/logos/grok.svg",
    logoAlt: "Grok official logo",
    status: "planned",
    statusLabel: "Planned",
    mechanism: "Authorized multi-bot task exchange when supported",
  },
]

const COLLAB_STEPS = [
  { n: "01", text: "Owner gives Nexus a task" },
  { n: "02", text: "Nexus checks whether an external agent fits" },
  { n: "03", text: "Verifies permissions & data-sharing rules" },
  { n: "04", text: "Sends authorized task via supported integration" },
  { n: "05", text: "External agent executes on its own platform" },
  { n: "06", text: "Nexus receives result/status for owner review" },
] as const

export function NexusAgentCollaborationVisual() {
  return (
    <div
      className="space-y-6"
      role="region"
      aria-label="Nexus AI Agent Collaboration diagram connecting Nexus AI Orchestrator with OpenAI Dots, Claude Duet, Meta Muse, and Grok Bot"
    >
      {/* Hub & Spoke Diagram */}
      <div className="rounded-3xl bg-white border border-black/8 p-5 sm:p-8 shadow-xs space-y-6">
        {/* Top Flow Pill + Legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-nx-accent-soft border border-nx-accent/25 text-[11px] font-mono uppercase tracking-wider text-nx-accent font-semibold">
            <span>Assign</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
            <span>Collaborate</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
            <span>Report Back</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] text-black/60">
            <span className="inline-flex items-center gap-2">
              <span className="w-6 border-t-2 border-solid border-emerald-600" aria-hidden="true" />
              <span>Verified supported integration</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-6 border-t-2 border-dashed border-nx-accent/65" aria-hidden="true" />
              <span>Planned / in development</span>
            </span>
          </div>
        </div>

        {/* Center Hub + Surrounding 4 Agents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left Pair: OpenAI Dots & Claude Duet */}
          <div className="lg:col-span-4 space-y-3">
            {EXTERNAL_AGENTS.slice(0, 2).map((agent) => (
              <div
                key={agent.id}
                className="relative rounded-2xl bg-nx-alt border border-black/7 p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white border border-black/8 flex items-center justify-center shrink-0 p-2 shadow-2xs">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={agent.logoSrc}
                      alt={agent.logoAlt}
                      width={22}
                      height={22}
                      className="w-5 h-5 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-medium text-nx-ink truncate">
                      {agent.name}
                    </div>
                    <div className="text-[11px] text-black/55 truncate">{agent.mechanism}</div>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-nx-accent-soft text-nx-accent border border-nx-accent/20">
                  {agent.statusLabel}
                </span>
              </div>
            ))}
          </div>

          {/* Center: Nexus AI Orchestrator Hub with dashed directional lines */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center py-2">
            <div className="w-full flex items-center justify-center gap-2">
              <div
                className="hidden lg:block flex-1 border-t-2 border-dashed border-nx-accent/55"
                aria-hidden="true"
              />
              <div className="w-full lg:w-auto lg:min-w-[210px] rounded-2xl bg-nx-accent-soft/75 border-2 border-nx-accent/35 p-5 text-center space-y-2 shadow-xs">
                <div className="w-12 h-12 rounded-2xl bg-white border border-black/8 flex items-center justify-center mx-auto shadow-2xs">
                  <Image
                    src="/nexus-logo.svg"
                    alt="Nexus official logo"
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </div>
                <div className="text-sm font-semibold text-nx-ink">Nexus AI Orchestrator</div>
                <p className="text-[11px] text-black/65 leading-snug">
                  Permission-checked task handoff &amp; result review
                </p>
              </div>
              <div
                className="hidden lg:block flex-1 border-t-2 border-dashed border-nx-accent/55"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Right Pair: Meta Muse & Grok Bot */}
          <div className="lg:col-span-4 space-y-3">
            {EXTERNAL_AGENTS.slice(2, 4).map((agent) => (
              <div
                key={agent.id}
                className="relative rounded-2xl bg-nx-alt border border-black/7 p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white border border-black/8 flex items-center justify-center shrink-0 p-2 shadow-2xs">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={agent.logoSrc}
                      alt={agent.logoAlt}
                      width={22}
                      height={22}
                      className="w-5 h-5 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-medium text-nx-ink truncate">
                      {agent.name}
                    </div>
                    <div className="text-[11px] text-black/55 truncate">{agent.mechanism}</div>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-nx-accent-soft text-nx-accent border border-nx-accent/20">
                  {agent.statusLabel}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 6-Step Compact Intended Workflow Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-2 border-t border-black/6">
          {COLLAB_STEPS.map((st) => (
            <div key={st.n} className="p-3 rounded-xl bg-nx-alt border border-black/5 space-y-1">
              <span className="text-[10px] font-mono text-nx-accent font-semibold block">
                {st.n}
              </span>
              <p className="text-[11px] text-nx-ink/85 leading-snug">{st.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Illustrative Example: Restaurant Marketing */}
      <div className="rounded-2xl bg-white border border-black/8 p-5 sm:p-6 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-start gap-3.5 max-w-3xl">
          <div className="w-10 h-10 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center shrink-0 mt-0.5">
            <Utensils className="w-4 h-4 text-nx-accent" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-medium text-nx-ink">
                Example: Restaurant Weekend Campaign
              </h3>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-nx-alt border border-black/8 text-black/55">
                Illustrative Workflow
              </span>
            </div>
            <p className="text-xs text-black/68 leading-relaxed">
              A restaurant owner asks Nexus to prepare a weekend campaign. Nexus organizes the
              business requirements and, when a compatible authorized connection is available, hands
              off a suitable creative task to an external agent such as Meta Muse. Once the
              deliverable returns through the supported workflow, Nexus asks the owner for approval
              before any sensitive publication action.
            </p>
          </div>
        </div>

        <div className="text-[11px] text-black/55 lg:max-w-[240px] lg:border-l lg:border-black/8 lg:pl-5 leading-relaxed shrink-0">
          Model APIs and autonomous-agent integrations are separate: connecting an OpenAI or
          Anthropic API does not automatically connect Dots or Duet.
        </div>
      </div>
    </div>
  )
}
