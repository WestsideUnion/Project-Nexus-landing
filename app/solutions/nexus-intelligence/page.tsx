import React from "react"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building2,
  Car,
  CheckCircle2,
  Cpu,
  KeyRound,
  Layers,
  Scale,
  ShieldCheck,
  Sliders,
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
import { AI_PRODUCT_COMPARISON } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Nexus Intelligence | Nexus by Westside Union",
  description:
    "The right intelligence for every part of your business. Nexus brings together industry-focused AI, evolving business knowledge, and flexible model orchestration in one managed ecosystem.",
}

const THREE_ADVANTAGES = [
  {
    icon: Sparkles,
    title: "Built to understand your industry",
    description:
      "Nexus develops specialized AI capabilities and knowledge resources around the work businesses actually do.",
  },
  {
    icon: Sliders,
    title: "The right AI for the task",
    description:
      "Some tasks need speed. Others need deeper reasoning or specialized knowledge. Nexus is designed to coordinate suitable intelligence for each job.",
  },
  {
    icon: KeyRound,
    title: "Your AI connections, your choice",
    description:
      "Use Nexus-managed intelligence or connect supported AI provider APIs that your business already maintains.",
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
      "The upcoming Nexus Knowledge Library is designed to provide relevant, jurisdiction-specific references with source citations and review boundaries.",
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
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <PixelIcon type="agents" size={34} />
              <Tag>NEXUS INTELLIGENCE</Tag>
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-[54px] font-light tracking-tight text-nx-ink leading-[1.06] text-balance"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              The right intelligence for every part of your business.
            </h1>

            <p className="text-sm sm:text-base text-black/68 leading-relaxed max-w-2xl font-light">
              Different business challenges need different kinds of intelligence. Nexus brings
              together industry-focused AI, specialized knowledge, and leading AI models through one
              managed ecosystem—built around the way your business works.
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

          {/* Elegant Hero Visual: Three Complementary Parts of Nexus Intelligence */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-nx-alt border border-black/8 p-6 sm:p-7 shadow-sm space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-black/6">
                <div className="w-11 h-11 rounded-2xl bg-white border border-black/8 flex items-center justify-center shadow-2xs shrink-0">
                  <Image
                    src="/nexus-logo.svg"
                    alt="Nexus"
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="text-sm font-medium text-nx-ink">Nexus Intelligence</div>
                  <div className="text-xs text-black/55">Three complementary layers working as one</div>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  {
                    icon: Sparkles,
                    title: "Nexus Industry AI Models",
                    desc: "Ongoing development and training focused on real industry workflows.",
                  },
                  {
                    icon: BookOpen,
                    title: "Nexus Knowledge Library",
                    desc: "Specialized, evolving business references for Edge and Enterprise.",
                  },
                  {
                    icon: Cpu,
                    title: "Nexus AI Orchestrator",
                    desc: "Coordinates Nexus models and approved external AI providers for each task.",
                  },
                ].map((layer) => {
                  const Icon = layer.icon
                  return (
                    <div
                      key={layer.title}
                      className="p-4 rounded-2xl bg-white border border-black/6 flex items-start gap-3 shadow-2xs"
                    >
                      <div className="w-8 h-8 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-medium text-nx-ink">
                          {layer.title}
                        </div>
                        <p className="text-xs text-black/60 leading-relaxed mt-0.5">{layer.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: THREE ADVANTAGES ────────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <Tag>WHY IT MATTERS</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Built around your business, not a single model.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {THREE_ADVANTAGES.map((adv) => {
              const Icon = adv.icon
              return (
                <div
                  key={adv.title}
                  className="p-7 rounded-2xl bg-white border border-black/7 shadow-2xs space-y-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-nx-accent" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-medium text-nx-ink leading-snug">{adv.title}</h3>
                  <p className="text-sm text-black/65 leading-relaxed">{adv.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: HOW NEXUS WORKS (CONCEPTUAL WORKFLOW) ───────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3 flex flex-col items-center">
            <Tag>HOW IT WORKS</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              From request to authorized result—automatically matched.
            </h2>
            <p className="text-sm text-black/62 max-w-xl leading-relaxed">
              You don&apos;t have to decide which AI model or reference guide to open. Nexus
              coordinates the right intelligence behind the scenes while keeping approvals in your
              hands.
            </p>
          </div>

          {/* Clean Stepped Conceptual Diagram */}
          <div className="rounded-3xl bg-nx-alt border border-black/8 p-6 sm:p-9 space-y-4">
            {/* Step 1 */}
            <div className="rounded-2xl bg-white border border-black/7 p-4 sm:p-5 flex items-center gap-4 shadow-2xs">
              <span className="w-8 h-8 rounded-full bg-nx-accent text-nx-accent-text text-xs font-mono font-semibold flex items-center justify-center shrink-0">
                01
              </span>
              <div>
                <div className="text-sm sm:text-base font-medium text-nx-ink">
                  Your business asks Nexus for help
                </div>
                <div className="text-xs text-black/55">
                  Via WhatsApp, SMS, Slack, email, or an authorized workflow trigger
                </div>
              </div>
            </div>

            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown className="w-4 h-4 text-black/30" />
            </div>

            {/* Step 2 */}
            <div className="rounded-2xl bg-white border border-black/7 p-4 sm:p-5 flex items-center gap-4 shadow-2xs">
              <span className="w-8 h-8 rounded-full bg-nx-accent text-nx-accent-text text-xs font-mono font-semibold flex items-center justify-center shrink-0">
                02
              </span>
              <div>
                <div className="text-sm sm:text-base font-medium text-nx-ink">
                  Nexus understands the task and checks the applicable permissions
                </div>
                <div className="text-xs text-black/55">
                  Confirms who is asking, what business information is authorized, and what requires
                  review
                </div>
              </div>
            </div>

            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown className="w-4 h-4 text-black/30" />
            </div>

            {/* Step 3: Orchestrator + 3 Paths */}
            <div className="rounded-2xl bg-white border border-nx-accent/30 p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex items-center gap-4">
                <span className="w-8 h-8 rounded-full bg-nx-accent text-nx-accent-text text-xs font-mono font-semibold flex items-center justify-center shrink-0">
                  03
                </span>
                <div>
                  <div className="text-sm sm:text-base font-medium text-nx-ink">
                    Nexus selects the appropriate intelligence
                  </div>
                  <div className="text-xs text-black/55">
                    Balances task suitability, reliability, privacy requirements, and cost
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                <div className="p-4 rounded-xl bg-nx-alt border border-black/6 space-y-1">
                  <div className="text-xs font-semibold text-nx-accent">Nexus Industry AI</div>
                  <p className="text-xs text-black/65 leading-relaxed">
                    Domain-focused capabilities being developed for everyday business workflows.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-nx-alt border border-black/6 space-y-1">
                  <div className="text-xs font-semibold text-nx-accent">
                    Nexus Knowledge Library
                  </div>
                  <p className="text-xs text-black/65 leading-relaxed">
                    Specialized, up-to-date reference collections for Edge and Enterprise.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-nx-alt border border-black/6 space-y-1">
                  <div className="text-xs font-semibold text-nx-accent">
                    Approved External AI Models
                  </div>
                  <p className="text-xs text-black/65 leading-relaxed">
                    Suitable models from providers like OpenAI, Anthropic, Google, and xAI where
                    configured.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown className="w-4 h-4 text-black/30" />
            </div>

            {/* Step 4 */}
            <div className="rounded-2xl bg-white border border-black/7 p-4 sm:p-5 flex items-center gap-4 shadow-2xs">
              <span className="w-8 h-8 rounded-full bg-nx-accent text-nx-accent-text text-xs font-mono font-semibold flex items-center justify-center shrink-0">
                04
              </span>
              <div>
                <div className="text-sm sm:text-base font-medium text-nx-ink">
                  Nexus prepares a result or takes an authorized action
                </div>
                <div className="text-xs text-black/55">
                  Delivers a clear summary, draft, recommendation, or approved tool update
                </div>
              </div>
            </div>

            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown className="w-4 h-4 text-black/30" />
            </div>

            {/* Step 5 */}
            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-4 sm:p-5 flex items-center gap-4 shadow-2xs">
              <span className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm sm:text-base font-medium text-nx-ink">
                  Your team reviews sensitive actions when required
                </div>
                <div className="text-xs text-black/65">
                  Orders, refunds, customer messages, and policy exceptions wait for explicit
                  approval
                </div>
              </div>
            </div>

            <p className="text-[11px] text-black/50 text-center pt-2">
              Conceptual workflow showing how Nexus Intelligence coordinates models, knowledge, and
              approvals. Specific routing and library availability depend on plan and confirmed
              configuration.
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
              Examples of how Nexus combines authorized business data, specialized references, and
              suitable AI models around real workflows.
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
            Scenarios above illustrate configured workflows alongside upcoming Nexus Knowledge
            Library and multi-model orchestration capabilities. Availability of individual
            connectors, models, and knowledge collections is confirmed during onboarding.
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
              Already using an AI provider? Bring it into your workflow.
            </h2>
            <p className="text-sm text-black/68 leading-relaxed">
              Nexus is designed to give businesses greater flexibility. Connect supported AI
              provider APIs and choose how they work alongside Nexus intelligence, without
              rebuilding your entire business workflow.
            </p>
            <p className="text-xs text-black/55 leading-relaxed">
              No external provider account is required to start using Nexus. When you choose to
              connect your own supported API credentials, Westside Union helps confirm supported
              routing, security, and cost visibility.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  title: "Nexus-Managed Models",
                  desc: "Use Nexus's default model configuration out of the box—no separate AI account required.",
                },
                {
                  title: "Owner-Connected APIs",
                  desc: "Connect your own authorized OpenAI, Anthropic, Google, or xAI API credentials where supported.",
                },
                {
                  title: "Task-Based Selection",
                  desc: "Keep everyday operations on Nexus defaults while authorizing a specific provider for selected tasks.",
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
                <strong>Clear boundaries:</strong> Customer API credentials are protected, routing
                follows approved rules, and external usage is billed directly by your provider.
              </p>
              <p className="text-black/60">
                Personal consumer subscriptions (such as ChatGPT Plus or Claude Pro) do not
                automatically include business API access. Nexus can coexist with tools like Dots,
                Duet, Grok Bot, or Muse via standard workflows, but does not directly control
                third-party autonomous agents.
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
                Industry knowledge that keeps evolving.
              </h2>
              <p className="text-sm text-black/68 leading-relaxed">
                Business knowledge changes. Regulations are updated, industry practices evolve, and
                new information becomes available. Nexus is developing and maintaining specialized
                knowledge resources designed to keep relevant information accessible within your
                business AI environment.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-black/7 text-xs text-black/65 max-w-sm leading-relaxed shadow-2xs">
              <strong className="text-nx-ink block mb-1">Updated without retraining models</strong>
              The Knowledge Library is maintained separately from AI model training—allowing
              reference material, dates, and citations to be updated cleanly as rules change.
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
              <strong>Jurisdiction &amp; professional review:</strong> Nexus Knowledge Library
              access is an upcoming premium capability for Nexus Edge and Enterprise. Collections
              are designed to be scoped by jurisdiction (for example, Ontario rules do not
              automatically apply across all Canadian provinces), versioned with effective dates,
              and developed with relevant subject-matter experts where appropriate.
            </p>
            <p className="text-black/55">
              Reference libraries assist with locating information and preparing questions or
              documents—they do not replace licensed lawyers, accountants, tax advisers, or
              clinicians.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: COMPARISON WITH OTHER AI PRODUCTS ───────────────────── */}
      <section
        id="ai-comparison"
        className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6 scroll-mt-24"
      >
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="max-w-3xl space-y-3">
            <Tag>AI PRODUCT LANDSCAPE</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Different AI products. Different approaches.
            </h2>
            <p className="text-sm text-black/68 leading-relaxed">
              Leading AI tools all help individuals and organizations get real work done. Nexus
              focuses on a managed business ecosystem—combining industry-oriented resources,
              configurable model infrastructure, and organization-specific operations supported by
              Westside Union.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-black/8 shadow-2xs">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-nx-alt border-b border-black/8 text-[10px] font-mono uppercase tracking-widest text-black/55">
                  <th className="py-3.5 px-5 font-medium w-44">Product</th>
                  <th className="py-3.5 px-5 font-medium">Primary Positioning</th>
                  <th className="py-3.5 px-5 font-medium text-right w-36">Official Site</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 text-xs sm:text-sm">
                {AI_PRODUCT_COMPARISON.map((row) => (
                  <tr
                    key={row.product}
                    className={row.highlight ? "bg-nx-accent-soft/45" : "bg-white"}
                  >
                    <td className="py-4 px-5 font-medium text-nx-ink whitespace-nowrap">
                      {row.product}
                    </td>
                    <td className="py-4 px-5 text-black/72 leading-relaxed">{row.positioning}</td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      {row.external ? (
                        <a
                          href={row.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-nx-accent hover:underline underline-offset-2"
                        >
                          <span>Official site</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          href={row.href}
                          className="inline-flex items-center gap-1 text-xs font-medium text-nx-accent hover:underline underline-offset-2"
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
            Descriptions summarize primary product emphases, not exclusive audiences. Visit each
            provider&apos;s official website for the latest features and availability.
          </p>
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
                  Managed AI assistance for the business owner.
                </h3>
                <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                  One primary business-owner account with managed everyday workflows, approved
                  connections, and Nexus-managed AI—no mandatory setup fee.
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
                  Dedicated capacity, team permissions &amp; industry knowledge.
                </h3>
                <p className="text-xs sm:text-sm text-black/68 leading-relaxed">
                  Hosted and managed by Westside Union with dedicated capacity, optional team
                  access and role permissions, and upcoming premium Nexus Knowledge Library
                  capabilities.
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
                  Advanced governance, multi-location &amp; scoped knowledge.
                </h3>
                <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                  Built around larger organizations with multi-site and department permissions,
                  custom model routing, and scoped enterprise knowledge governance.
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
