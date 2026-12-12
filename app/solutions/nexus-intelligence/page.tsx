import React from "react"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import {
  ArrowRight,
  ArrowDown,
  BookOpen,
  Briefcase,
  Building2,
  Car,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
  Wrench,
} from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { ConsultationForm } from "@/components/consultation-form"
import { BackToTop, Tag } from "@/components/shared-ui"
import { PixelIcon } from "@/components/pixel-icon"
import { AiLandscapeComparison } from "@/components/nexus-visuals/ai-landscape-comparison"

export const metadata: Metadata = {
  title: "Nexus Intelligence | Nexus by Westside Union",
  description:
    "Nexus brings together the Nexus Research AI Model, the evolving Nexus Knowledge Library, and the Nexus AI Orchestrator in one managed business ecosystem.",
}

const THREE_TECH_CARDS = [
  {
    icon: Sparkles,
    title: "Nexus Research AI",
    description:
      "Our own industry-focused AI model, developed for specialized business intelligence and professional workflows.",
  },
  {
    icon: BookOpen,
    title: "Nexus Knowledge Library",
    description:
      "Specialized industry knowledge, maintained and updated as business requirements evolve.",
    label: "Edge & Enterprise — availability according to verified release status",
  },
  {
    icon: Cpu,
    title: "Nexus AI Orchestrator",
    description:
      "Nexus coordinates its own intelligence with suitable leading AI models—and can support your own approved API connections.",
  },
] as const

const BUSINESS_EXAMPLES = [
  {
    industry: "Restaurant",
    icon: Utensils,
    prompt: "Review inventory needs for the coming week.",
    howItWorks:
      "Nexus combines authorized business data, relevant operating procedures, and a suitable AI model to prepare a purchasing recommendation.",
    guardrail: "Any actual order placement requires the appropriate connector permissions and approval.",
  },
  {
    industry: "Automotive Dealership",
    icon: Car,
    prompt: "Analyze incoming inquiries and prepare follow-up priorities.",
    howItWorks:
      "Nexus uses authorized CRM information and an appropriate AI model to surface high-priority leads and organize daily sales follow-ups.",
    guardrail: "Lead visibility and customer records stay scoped to authorized dealership roles.",
  },
  {
    industry: "Professional Firm",
    icon: Briefcase,
    prompt: "Prepare an overview of a regulatory requirement.",
    howItWorks:
      "The planned Nexus Knowledge Library is designed to provide relevant, jurisdiction-specific references with source citations and review boundaries.",
    guardrail: "The firm remains responsible for qualified legal, accounting, or tax decisions.",
  },
  {
    industry: "Home Services",
    icon: Wrench,
    prompt: "Summarize new customer requests and recommend dispatch priorities.",
    howItWorks:
      "Nexus works with authorized scheduling information and business-specific operating procedures to help organize the day's field queue.",
    guardrail: "Dispatch updates and customer confirmations follow your configured approval rules.",
  },
] as const

const KNOWLEDGE_CATEGORIES = [
  {
    title: "Tax & Accounting",
    icon: Building2,
    desc: "Reference checklists, bookkeeping procedures, and jurisdiction-scoped tax overview material for preparation with your accountant.",
  },
  {
    title: "Legal & Compliance",
    icon: Scale,
    desc: "Structured regulatory references and licensing checklists scoped by province, state, or municipality.",
  },
  {
    title: "Human Resources",
    icon: Users,
    desc: "Employment-standards reference material, onboarding templates, and workplace policy playbooks.",
  },
  {
    title: "Industry Operations",
    icon: Layers,
    desc: "Practical sector playbooks, safety procedures, and day-to-day operational checklists.",
  },
] as const

export default function NexusIntelligencePage() {
  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      <MobileNav />

      {/* ── SECTION 1: HERO ────────────────────────────────────────────────── */}
      <section className="pt-36 pb-20 px-6 md:px-12 lg:px-20 border-b border-black/6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <PixelIcon type="agents" size={34} />
              <Tag>NEXUS INTELLIGENCE</Tag>
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-[52px] font-light tracking-tight text-nx-ink leading-[1.06] text-balance"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              The right intelligence for every part of your business.
            </h1>

            <p className="text-sm sm:text-base text-black/68 leading-relaxed max-w-xl font-light">
              Nexus is more than access to external AI models. It brings together Nexus
              Research&apos;s own intelligence, specialized industry knowledge, and the flexibility
              of leading AI providers in one managed business ecosystem.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium uppercase tracking-widest hover:bg-nx-accent-hover transition-colors shadow-sm"
              >
                <span>Talk to Westside Union</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/pricing"
                className="px-6 py-3.5 rounded-xl border border-black/20 text-black/80 text-xs font-medium uppercase tracking-widest hover:border-black/40 hover:text-black hover:bg-black/3 transition-all"
              >
                Compare Plans
              </Link>
            </div>
          </div>

          {/* Right: 3 Simplified Technology Cards */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-nx-alt border border-black/8 p-5 sm:p-7 shadow-sm space-y-3.5">
              <div className="flex items-center gap-3 pb-3.5 border-b border-black/6">
                <div className="w-10 h-10 rounded-2xl bg-white border border-black/8 flex items-center justify-center shadow-2xs shrink-0">
                  <Image
                    src="/nexus-logo.svg"
                    alt="Nexus"
                    width={26}
                    height={26}
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="text-sm font-medium text-nx-ink">
                    Three Connected Components
                  </div>
                  <div className="text-xs text-black/55">
                    One managed ecosystem built around your business
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {THREE_TECH_CARDS.map((card) => {
                  const Icon = card.icon
                  return (
                    <div
                      key={card.title}
                      className="p-4 sm:p-5 rounded-2xl bg-white border border-black/6 flex items-start gap-3.5 shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <h2 className="text-sm font-medium text-nx-ink">{card.title}</h2>
                        <p className="text-xs text-black/65 leading-relaxed">{card.description}</p>
                        {"label" in card && card.label && (
                          <p className="text-[11px] font-medium text-nx-accent pt-0.5">
                            {card.label}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: THREE CORE PILLARS + EXPANDABLE TECHNICAL DETAILS ──── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <Tag>NEXUS ARCHITECTURE</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Different tasks. The right AI for each one.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white border border-black/7 shadow-2xs space-y-3">
              <div className="text-[10px] font-mono uppercase tracking-widest text-nx-accent font-semibold">
                01 · Own Intelligence
              </div>
              <h3 className="text-lg font-medium text-nx-ink">Nexus Research AI Model</h3>
              <p className="text-sm text-black/65 leading-relaxed">
                At the heart of Nexus is our own industry-focused AI model, developed to understand
                specialized business tasks and professional workflows. It works alongside other
                leading AI models, giving Nexus its own intelligence rather than relying entirely on
                outside providers.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-black/7 shadow-2xs space-y-3">
              <div className="text-[10px] font-mono uppercase tracking-widest text-nx-accent font-semibold">
                02 · Intelligent Coordination
              </div>
              <h3 className="text-lg font-medium text-nx-ink">Nexus AI Orchestrator</h3>
              <p className="text-sm text-black/65 leading-relaxed">
                Nexus brings together our own intelligence and leading AI models in one managed
                environment. Instead of depending on a single model for everything, Nexus is
                designed to select appropriate capabilities for different business tasks—potentially
                including supported models from OpenAI, Anthropic, Google, and xAI.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-black/7 shadow-2xs space-y-3">
              <div className="text-[10px] font-mono uppercase tracking-widest text-nx-accent font-semibold">
                03 · Evolving Reference Layer
              </div>
              <h3 className="text-lg font-medium text-nx-ink">Nexus Knowledge Library</h3>
              <p className="text-sm text-black/65 leading-relaxed">
                Nexus combines AI with specialized industry knowledge developed and maintained for
                real business needs. From operating procedures to professional reference
                information, our goal is to keep relevant knowledge accessible as industries and
                requirements change.
              </p>
            </div>
          </div>

          {/* Expandable Technical Details Drawer */}
          <details className="group rounded-2xl bg-white border border-black/8 shadow-2xs overflow-hidden">
            <summary className="list-none cursor-pointer px-6 py-4 flex items-center justify-between gap-4 hover:bg-nx-alt/60 transition-colors">
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-nx-alt border border-black/8 text-black/60">
                  Optional Reading
                </span>
                <span className="text-sm font-medium text-nx-ink">
                  Technical details: Nexus Research AI Model, Orchestration &amp; Nexus Bot
                </span>
              </div>
              <ChevronDown
                className="w-4 h-4 text-black/50 transition-transform duration-200 group-open:rotate-180 shrink-0"
                aria-hidden="true"
              />
            </summary>

            <div className="px-6 pb-6 pt-4 border-t border-black/6 grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-black/68 leading-relaxed">
              <div className="space-y-1.5">
                <h4 className="font-medium text-nx-ink">
                  Nexus Research AI Model (753B-parameter class)
                </h4>
                <p>
                  Nexus Research is developing a proprietary, industry-focused 753-billion-parameter
                  AI model with industry-professional involvement as part of an ongoing development
                  and evaluation program. Exact model versions, training provenance, evaluation
                  results, and release availability are governed by our internal model registry and
                  confirmed per commercial release.
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-medium text-nx-ink">
                  Role within the Nexus Bot ecosystem
                </h4>
                <p>
                  The Nexus Research AI Model is also intended for high-level reasoning and
                  workflow tasks within the Nexus Bot ecosystem. Remote model inference is kept
                  strictly separate from local on-robot safety, sensing, and real-time physical
                  control—the 753B model does not run locally on robot hardware.
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-medium text-nx-ink">
                  Separation of model, library &amp; orchestrator
                </h4>
                <p>
                  The Nexus Research AI Model is distinct from both the Nexus AI Orchestrator
                  (which coordinates model selection across approved internal and external APIs
                  according to task, privacy, availability, and cost) and the Nexus Knowledge
                  Library (which updates reference documents independently without retraining model
                  weights).
                </p>
              </div>
            </div>
          </details>
        </div>
      </section>

      {/* ── SECTION 3: CONCEPTUAL ARCHITECTURE DIAGRAM ─────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3 flex flex-col items-center">
            <Tag>HOW IT CONNECTS</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              One environment. Coordinated behind the scenes.
            </h2>
            <p className="text-sm text-black/62 max-w-xl leading-relaxed">
              The Nexus Research AI Model and Nexus Knowledge Library are separate resources. The
              Nexus AI Orchestrator coordinates the right combination for each authorized business
              request.
            </p>
          </div>

          <div className="rounded-3xl bg-nx-alt border border-black/8 p-6 sm:p-9 space-y-3.5">
            {/* Layer 1 */}
            <div className="rounded-2xl bg-white border border-black/7 p-4 sm:p-5 flex items-center justify-between gap-4 shadow-2xs">
              <div className="flex items-center gap-3.5">
                <span className="w-8 h-8 rounded-full bg-nx-accent text-nx-accent-text text-xs font-mono font-semibold flex items-center justify-center shrink-0">
                  01
                </span>
                <div>
                  <div className="text-sm sm:text-base font-medium text-nx-ink">
                    Business Owner / Authorized Team
                  </div>
                  <div className="text-xs text-black/55">
                    Owner account on Cloud; authorized staff roles planned on Edge &amp; Enterprise
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown className="w-4 h-4 text-black/30" />
            </div>

            {/* Layer 2 */}
            <div className="rounded-2xl bg-white border border-black/7 p-4 sm:p-5 flex items-center gap-3.5 shadow-2xs">
              <span className="w-8 h-8 rounded-full bg-nx-accent text-nx-accent-text text-xs font-mono font-semibold flex items-center justify-center shrink-0">
                02
              </span>
              <div>
                <div className="text-sm sm:text-base font-medium text-nx-ink">
                  Nexus Business Environment
                </div>
                <div className="text-xs text-black/55">
                  Enforces business permissions, connected app boundaries, and approval policies
                </div>
              </div>
            </div>

            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown className="w-4 h-4 text-black/30" />
            </div>

            {/* Layer 3: Orchestrator + 3 Coordinated Resources */}
            <div className="rounded-2xl bg-white border border-nx-accent/30 p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex items-center gap-3.5">
                <span className="w-8 h-8 rounded-full bg-nx-accent text-nx-accent-text text-xs font-mono font-semibold flex items-center justify-center shrink-0">
                  03
                </span>
                <div>
                  <div className="text-sm sm:text-base font-medium text-nx-ink">
                    Nexus AI Orchestrator
                  </div>
                  <div className="text-xs text-black/55">
                    Selects and coordinates the appropriate resources for the task
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                <div className="p-4 rounded-xl bg-nx-alt border border-black/6 space-y-1">
                  <div className="text-xs font-semibold text-nx-accent">
                    Nexus Research AI Model
                  </div>
                  <p className="text-xs text-black/65 leading-relaxed">
                    Industry-focused intelligence built for specialized business workflows.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-nx-alt border border-black/6 space-y-1">
                  <div className="text-xs font-semibold text-nx-accent">
                    Nexus Knowledge Library
                  </div>
                  <p className="text-xs text-black/65 leading-relaxed">
                    Continuously maintained industry references (planned · Edge &amp; Enterprise).
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-nx-alt border border-black/6 space-y-1">
                  <div className="text-xs font-semibold text-nx-accent">
                    Approved External AI Models
                  </div>
                  <p className="text-xs text-black/65 leading-relaxed">
                    Supported models from OpenAI, Anthropic, Google, and xAI where configured.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown className="w-4 h-4 text-black/30" />
            </div>

            {/* Layer 4 */}
            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-4 sm:p-5 flex items-center gap-3.5 shadow-2xs">
              <span className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm sm:text-base font-medium text-nx-ink">
                  Business Answers, Recommendations &amp; Authorized Actions
                </div>
                <div className="text-xs text-black/65">
                  Clear summaries, drafts, and permitted actions—with sensitive steps waiting for
                  review
                </div>
              </div>
            </div>

            <p className="text-[11px] text-black/50 text-center pt-2">
              Conceptual architecture diagram. Specific model routing paths, external provider
              connections, and Knowledge Library collections depend on your plan and confirmed
              production availability.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: BUSINESS EXAMPLES ───────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <Tag>REAL BUSINESS SCENARIOS</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              What this looks like in everyday operations.
            </h2>
            <p className="text-sm text-black/62 leading-relaxed">
              Practical examples showing how authorized business data, specialized references, and
              suitable AI models work together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUSINESS_EXAMPLES.map((ex) => {
              const Icon = ex.icon
              return (
                <div
                  key={ex.industry}
                  className="p-6 sm:p-7 rounded-2xl bg-white border border-black/7 shadow-2xs flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                      </div>
                      <h3 className="text-base font-medium text-nx-ink">{ex.industry}</h3>
                    </div>

                    <div className="p-3.5 rounded-xl bg-nx-alt border border-black/5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-black/45 block mb-1">
                        Business Request
                      </span>
                      <p className="text-sm font-medium text-nx-ink">&ldquo;{ex.prompt}&rdquo;</p>
                    </div>

                    <p className="text-xs sm:text-sm text-black/68 leading-relaxed">
                      {ex.howItWorks}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/6 flex items-start gap-2 text-xs text-black/60">
                    <ShieldCheck
                      className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{ex.guardrail}</span>
                  </div>
                </div>
              )
            })}
          </div>

          <p className="text-[11px] text-black/50 leading-relaxed">
            Examples illustrate configured workflows alongside planned Nexus Knowledge Library and
            multi-model capabilities. Exact availability of connectors, models, and knowledge
            collections is confirmed during onboarding.
          </p>
        </div>
      </section>

      {/* ── SECTION 5: BRING YOUR OWN AI API ───────────────────────────────── */}
      <section
        id="byo-api"
        className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <Tag>BRING YOUR OWN AI API</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight leading-[1.1]"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Already have an AI API? Connect it to Nexus.
            </h2>
            <p className="text-sm text-black/68 leading-relaxed">
              Use Nexus&apos;s managed AI configuration or connect your own supported AI provider
              APIs. Nexus is designed to bring your selected intelligence into the same business
              environment, without requiring you to manage separate workflows for every model.
            </p>
            <p className="text-xs text-black/55 leading-relaxed">
              No external AI account is required to get started. When you choose to connect
              supported provider credentials, Westside Union confirms supported routing, tenant
              protection, and billing boundaries during setup.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  title: "Nexus-Managed AI",
                  desc: "Ready out of the box with Nexus's default model configuration—no external API keys required.",
                },
                {
                  title: "Your Own Provider APIs",
                  desc: "Connect supported external API credentials (such as OpenAI or Anthropic) where tested and available.",
                },
                {
                  title: "Approved Task Selection",
                  desc: "Keep everyday operations on Nexus defaults while authorizing your own API for selected tasks.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="p-5 rounded-2xl bg-nx-alt border border-black/7 space-y-2"
                >
                  <h3 className="text-sm font-medium text-nx-ink">{card.title}</h3>
                  <p className="text-xs text-black/65 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-nx-accent-soft/55 border border-nx-accent/20 text-xs text-black/72 leading-relaxed space-y-2">
              <p>
                <strong>Protected &amp; transparent:</strong> Customer-supplied API credentials are
                scoped to your tenant, follow approved routing and data-sharing policies, and are
                billed directly by your chosen provider.
              </p>
              <p className="text-black/60">
                API credentials are separate from personal consumer subscriptions such as ChatGPT
                Plus or Claude Pro. Connecting an external model API does not mean Nexus directly
                controls standalone third-party agents like Dots, Duet, Grok Bot, or Muse.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: INDUSTRY KNOWLEDGE LIBRARY ──────────────────────────── */}
      <section
        id="knowledge-library"
        className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <Tag>NEXUS KNOWLEDGE LIBRARY · EDGE &amp; ENTERPRISE</Tag>
              <h2
                className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                Specialized knowledge. Continuously evolving.
              </h2>
              <p className="text-sm text-black/68 leading-relaxed">
                Nexus combines AI with specialized industry knowledge developed and maintained for
                real business needs. From operating procedures to professional reference information,
                our goal is to keep relevant knowledge accessible as industries and requirements
                change.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-black/7 text-xs text-black/65 max-w-sm leading-relaxed shadow-2xs">
              <strong className="text-nx-ink block mb-1">
                Updated independently of model retraining
              </strong>
              Knowledge Library content is maintained separately from AI-model training—allowing
              regulatory and operational updates to be published without retraining the underlying
              model.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {KNOWLEDGE_CATEGORIES.map((cat) => {
              const Icon = cat.icon
              return (
                <div
                  key={cat.title}
                  className="p-5 rounded-2xl bg-white border border-black/7 shadow-2xs space-y-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-medium text-nx-ink">{cat.title}</h3>
                  <p className="text-xs text-black/62 leading-relaxed">{cat.desc}</p>
                </div>
              )
            })}
          </div>

          <div className="p-5 rounded-2xl bg-white border border-black/7 text-xs text-black/65 leading-relaxed space-y-1.5">
            <p>
              <strong>Availability, jurisdiction &amp; professional review:</strong> The Nexus
              Knowledge Library is a planned premium capability for Nexus Edge and Enterprise.
              Collections are designed to be scoped by jurisdiction (for example, Ontario rules do
              not automatically apply across all Canadian provinces), versioned with effective
              dates, and verified before release.
            </p>
            <p className="text-black/55">
              Reference material assists with research, preparation, and identifying questions for
              professionals—it does not replace licensed lawyers, accountants, tax advisers, or
              clinicians.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: REDESIGNED AI PRODUCT LANDSCAPE (PRICING STYLE) ─────── */}
      <section
        id="ai-comparison"
        className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="max-w-3xl space-y-3">
            <Tag>AI PRODUCT LANDSCAPE</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Different AI products. Different approaches.
            </h2>
            <p className="text-sm text-black/68 leading-relaxed">
              AI tools can support people and businesses in different ways. Here&apos;s how their
              primary approaches compare—and where Nexus fits into the picture.
            </p>
          </div>

          <AiLandscapeComparison />
        </div>
      </section>

      {/* ── SECTION 8: PLAN AVAILABILITY ───────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <Tag>PLAN AVAILABILITY</Tag>
              <h2
                className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                Choose the level of intelligence and governance you need.
              </h2>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-xs font-medium text-nx-accent hover:underline underline-offset-4 shrink-0"
            >
              <span>See full pricing &amp; comparison</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white border border-black/7 shadow-2xs flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="font-pixel text-[11px] tracking-widest text-black/50">
                  NEXUS CLOUD
                </div>
                <h3 className="text-lg font-medium text-nx-ink">
                  Owner-only managed AI assistance.
                </h3>
                <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                  One primary business-owner account with managed everyday workflows, approved
                  connections, and Nexus-managed AI—with no mandatory setup fee.
                </p>
              </div>
              <Link
                href="/pricing"
                className="text-xs font-medium text-nx-accent hover:underline underline-offset-4 inline-flex items-center gap-1"
              >
                <span>Explore Nexus Cloud →</span>
              </Link>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-nx-accent/35 shadow-xs flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="font-pixel text-[11px] tracking-widest text-nx-accent font-semibold">
                  NEXUS EDGE
                </div>
                <h3 className="text-lg font-medium text-nx-ink">
                  Dedicated capacity, team permissions &amp; premium knowledge.
                </h3>
                <p className="text-xs sm:text-sm text-black/68 leading-relaxed">
                  Hosted and managed by Westside Union (no local hardware required) with dedicated
                  capacity, planned multi-user access, customizable employee permissions, and
                  premium knowledge resources.
                </p>
              </div>
              <Link
                href="/nexus-edge"
                className="text-xs font-medium text-nx-accent hover:underline underline-offset-4 inline-flex items-center gap-1"
              >
                <span>Explore Nexus Edge →</span>
              </Link>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-black/7 shadow-2xs flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="font-pixel text-[11px] tracking-widest text-black/50">
                  NEXUS ENTERPRISE
                </div>
                <h3 className="text-lg font-medium text-nx-ink">
                  Advanced organization controls &amp; scoped enterprise knowledge.
                </h3>
                <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                  Built around larger organizations with multi-location operations, department
                  permissions, custom model coordination, and scoped enterprise knowledge
                  requirements.
                </p>
              </div>
              <a
                href="#contact"
                className="text-xs font-medium text-nx-accent hover:underline underline-offset-4 inline-flex items-center gap-1"
              >
                <span>Talk to Sales →</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONSULTATION FORM ───────────────────────────────────────────────── */}
      <ConsultationForm
        title="Find the right Nexus setup for your business."
        subtitle="Tell us about your industry, tools, and goals. We'll walk you through how Nexus Cloud, Edge, or Enterprise can fit your operations."
      />

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
