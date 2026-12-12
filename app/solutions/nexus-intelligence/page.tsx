import React from "react"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  Cpu,
  Server,
  ShieldCheck,
  Sparkles,
  Utensils,
  Wrench,
} from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { ConsultationForm } from "@/components/consultation-form"
import { BackToTop, Tag } from "@/components/shared-ui"
import { PixelIcon } from "@/components/pixel-icon"
import {
  NexusResearchAiVisual,
  NexusOrchestratorVisual,
  NexusKnowledgePrivacyVisual,
} from "@/components/nexus-visuals/nexus-intelligence-diagrams"
import { AiLandscapeComparison } from "@/components/nexus-visuals/ai-landscape-comparison"

export const metadata: Metadata = {
  title: "Nexus Intelligence | Nexus by Westside Union",
  description:
    "The right intelligence for every part of your business. Nexus combines Nexus Research AI (4B and 753B), the Nexus AI Orchestrator, specialized industry knowledge, and optional private on-site data libraries.",
}

const HERO_PILLARS = [
  {
    icon: Sparkles,
    title: "Nexus Research AI (4B & 753B)",
    desc: "Our own model family—compact local intelligence on Nexus Bot paired with advanced remote reasoning.",
  },
  {
    icon: Cpu,
    title: "Nexus AI Orchestrator",
    desc: "Coordinates Nexus Research AI with approved external models and optional owner-connected APIs.",
  },
  {
    icon: BookOpen,
    title: "Industry Knowledge Library",
    desc: "Evolving professional reference material for Edge and Enterprise, updated independently of model training.",
  },
  {
    icon: Server,
    title: "Private On-Site Data Library",
    desc: "Optional local storage and retrieval for confidential company documents on Edge and Enterprise.",
  },
] as const

const BUSINESS_EXAMPLES = [
  {
    industry: "Restaurant",
    icon: Utensils,
    request: "Review inventory needs for the coming week.",
    outcome:
      "Combines authorized business records, private kitchen SOPs, and a suitable AI model to prepare a purchasing recommendation.",
    guardrail: "Actual order placement requires connector permissions and owner approval.",
  },
  {
    industry: "Professional Firm",
    icon: Briefcase,
    request: "Prepare an overview of a regulatory requirement.",
    outcome:
      "Brings together internal firm templates from a private library with jurisdiction-scoped references from the upcoming Knowledge Library.",
    guardrail: "Assists preparation and research—the firm remains responsible for legal or tax decisions.",
  },
  {
    industry: "Home Services",
    icon: Wrench,
    request: "Summarize new job requests and recommend dispatch priorities.",
    outcome:
      "Coordinates authorized scheduling data and private trade operating procedures to organize the day's field queue.",
    guardrail: "Customer confirmations and dispatch changes follow your approval rules.",
  },
] as const

export default function NexusIntelligencePage() {
  return (
    <div className="bg-nx-alt text-nx-ink min-h-screen font-sans antialiased selection:bg-black selection:text-white">
      <MobileNav />

      {/* ── 1. HERO ────────────────────────────────────────────────────────── */}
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
              Nexus brings together our own AI, specialized business knowledge, private on-site data
              options, and leading external models in one managed business ecosystem.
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

          {/* Right: 4-Pillar At-a-Glance Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-nx-alt border border-black/8 p-5 sm:p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-3 pb-3 border-b border-black/6">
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
                  <div className="text-sm font-medium text-nx-ink">Inside Nexus Intelligence</div>
                  <div className="text-xs text-black/55">
                    Four connected capabilities—managed as one
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {HERO_PILLARS.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.title}
                      className="p-4 rounded-2xl bg-white border border-black/6 space-y-2 shadow-2xs"
                    >
                      <div className="w-8 h-8 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                      </div>
                      <h2 className="text-xs sm:text-sm font-medium text-nx-ink leading-snug">
                        {item.title}
                      </h2>
                      <p className="text-[11px] text-black/62 leading-relaxed">{item.desc}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. NEXUS RESEARCH AI (4B & 753B VISUAL A) ──────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="max-w-2xl space-y-3">
            <Tag>NEXUS RESEARCH AI</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Two scales of intelligence. One connected ecosystem.
            </h2>
            <p className="text-sm text-black/68 leading-relaxed">
              From compact intelligence running on Nexus Bot to advanced reasoning powered by our
              larger Nexus Research AI model, Nexus brings different levels of intelligence together
              according to the task.
            </p>
          </div>

          <NexusResearchAiVisual />

          <details className="group rounded-2xl bg-nx-alt border border-black/7 overflow-hidden">
            <summary className="list-none cursor-pointer px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-black/[0.02] transition-colors">
              <span className="text-xs sm:text-sm font-medium text-nx-ink">
                Technical details: 4B local vs. 753B remote architecture &amp; safety separation
              </span>
              <ChevronDown
                className="w-4 h-4 text-black/50 transition-transform duration-200 group-open:rotate-180 shrink-0"
                aria-hidden="true"
              />
            </summary>
            <div className="px-5 pb-5 pt-3 border-t border-black/6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-black/65 leading-relaxed">
              <p>
                <strong>Model family &amp; registry governance:</strong> Nexus Research AI is an
                ongoing model development program featuring a compact 4B local configuration and a
                larger 753B remote configuration. Model identifiers, training provenance, evaluation
                benchmarks, and production availability are tracked in our internal model registry
                and confirmed per commercial release.
              </p>
              <p>
                <strong>On-robot safety independence:</strong> The 4B model supports responsive
                local AI tasks on Nexus Bot and can work in parallel with remote 753B reasoning
                through the Nexus AI Orchestrator. The 753B model does not run on embedded robot
                hardware, and local robot motion and emergency safety functions remain independent
                of AI-model availability.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* ── 3. NEXUS AI ORCHESTRATOR (VISUAL B) ────────────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="max-w-2xl space-y-3">
            <Tag>NEXUS AI ORCHESTRATOR</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Nexus chooses the right intelligence for the job.
            </h2>
            <p className="text-sm text-black/68 leading-relaxed">
              Instead of relying on one model for every problem, Nexus coordinates Nexus Research AI
              with approved external models—such as supported models from OpenAI, Anthropic, Google,
              and xAI—plus your own optional AI API credentials.
            </p>
          </div>

          <NexusOrchestratorVisual />

          <details className="group rounded-2xl bg-white border border-black/7 overflow-hidden">
            <summary className="list-none cursor-pointer px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-nx-alt/60 transition-colors">
              <span className="text-xs sm:text-sm font-medium text-nx-ink">
                More on Bring Your Own AI API, billing &amp; provider boundaries
              </span>
              <ChevronDown
                className="w-4 h-4 text-black/50 transition-transform duration-200 group-open:rotate-180 shrink-0"
                aria-hidden="true"
              />
            </summary>
            <div className="px-5 pb-5 pt-3 border-t border-black/6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-black/65 leading-relaxed">
              <p>
                <strong>Optional &amp; tenant-scoped:</strong> Connecting your own AI provider API
                is completely optional—Nexus includes managed AI out of the box. Customer-supplied
                credentials are protected per tenant, and external usage charges, permissions, and
                provider availability depend on your plan and provider account.
              </p>
              <p>
                <strong>Clear boundaries:</strong> Business API credentials are separate from
                personal consumer plans such as ChatGPT Plus or Claude Pro. Not every model on the
                market is automatically supported, and connecting an external API does not imply
                direct control of third-party autonomous agents.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* ── 4. KNOWLEDGE & PRIVACY (VISUAL C) ──────────────────────────────── */}
      <section
        id="knowledge-library"
        className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="max-w-2xl space-y-3">
            <Tag>KNOWLEDGE &amp; PRIVACY · EDGE &amp; ENTERPRISE</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Your knowledge. Your business. Your control.
            </h2>
            <p className="text-sm text-black/68 leading-relaxed">
              For businesses that handle confidential information, Nexus Edge and Enterprise can be
              configured with a private, on-site data library—giving authorized teams access to
              their own business knowledge with greater control over where information is stored and
              processed.
            </p>
          </div>

          <NexusKnowledgePrivacyVisual />

          <details className="group rounded-2xl bg-nx-alt border border-black/7 overflow-hidden">
            <summary className="list-none cursor-pointer px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-black/[0.02] transition-colors">
              <span className="text-xs sm:text-sm font-medium text-nx-ink">
                Governance details: Ownership, offline scope &amp; professional advice boundaries
              </span>
              <ChevronDown
                className="w-4 h-4 text-black/50 transition-transform duration-200 group-open:rotate-180 shrink-0"
                aria-hidden="true"
              />
            </summary>
            <div className="px-5 pb-5 pt-3 border-t border-black/6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-black/65 leading-relaxed">
              <p>
                <strong>Two distinct resources:</strong> The Nexus Knowledge Library (industry
                references maintained by Nexus Research and contributors) and the Nexus Private Data
                Library (your company&apos;s confidential files) follow separate ownership, access,
                retention, and privacy policies. Both are planned premium capabilities exclusive to
                Nexus Edge and Enterprise, subject to agreed deployment scope.
              </p>
              <p>
                <strong>Local storage vs. offline AI:</strong> Standard hosted Nexus Edge does not
                require on-site hardware. Where a private on-site data library is deployed, local
                retrieval can continue serving supported local workflows during internet outages,
                though full offline AI inference requires separately supported local models.
                Industry references assist preparation and never replace licensed lawyers,
                accountants, tax advisers, or clinicians.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* ── 5. REAL BUSINESS EXAMPLES (3 CONCISE SCENARIOS) ────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="max-w-2xl space-y-2">
            <Tag>REAL BUSINESS EXAMPLES</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Built for everyday business decisions.
            </h2>
            <p className="text-sm text-black/65 leading-relaxed">
              Three practical ways Nexus brings business data, specialized knowledge, and suitable
              AI together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BUSINESS_EXAMPLES.map((ex) => {
              const Icon = ex.icon
              return (
                <div
                  key={ex.industry}
                  className="p-6 rounded-2xl bg-white border border-black/7 shadow-2xs flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm sm:text-base font-medium text-nx-ink">
                        {ex.industry}
                      </h3>
                    </div>

                    <div className="p-3 rounded-xl bg-nx-alt border border-black/5 text-xs font-medium text-nx-ink">
                      &ldquo;{ex.request}&rdquo;
                    </div>

                    <p className="text-xs text-black/68 leading-relaxed">{ex.outcome}</p>
                  </div>

                  <div className="pt-3 border-t border-black/6 flex items-start gap-2 text-[11px] text-black/58">
                    <ShieldCheck
                      className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{ex.guardrail}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 6. AI PRODUCT LANDSCAPE (PRICING-STYLE COMPARISON) ─────────────── */}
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

      {/* ── 7. EXPLORE NEXUS PLANS ─────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <Tag>EXPLORE NEXUS PLANS</Tag>
              <h2
                className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                Start with the owner. Grow into your full ecosystem.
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
              <div className="space-y-2.5">
                <div className="font-pixel text-[11px] tracking-widest text-black/50">
                  NEXUS CLOUD
                </div>
                <h3 className="text-base font-medium text-nx-ink">
                  Owner-only, managed AI experience.
                </h3>
                <p className="text-xs text-black/65 leading-relaxed">
                  One primary business-owner account with everyday workflows, approved connections,
                  and managed AI—no mandatory setup fee.
                </p>
              </div>
              <Link
                href="/pricing"
                className="text-xs font-medium text-nx-accent hover:underline underline-offset-4"
              >
                Explore Nexus Cloud →
              </Link>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-nx-accent/35 shadow-xs flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="font-pixel text-[11px] tracking-widest text-nx-accent font-semibold">
                  NEXUS EDGE
                </div>
                <h3 className="text-base font-medium text-nx-ink">
                  Dedicated capacity, team permissions &amp; private data options.
                </h3>
                <p className="text-xs text-black/68 leading-relaxed">
                  Hosted and managed by Westside Union (no mandatory local hardware) with dedicated
                  capacity, planned employee permissions, professional knowledge resources, and
                  optional private on-site data capability.
                </p>
              </div>
              <Link
                href="/nexus-edge"
                className="text-xs font-medium text-nx-accent hover:underline underline-offset-4"
              >
                Explore Nexus Edge →
              </Link>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-black/7 shadow-2xs flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="font-pixel text-[11px] tracking-widest text-black/50">
                  NEXUS ENTERPRISE
                </div>
                <h3 className="text-base font-medium text-nx-ink">
                  Advanced organizational control &amp; custom deployments.
                </h3>
                <p className="text-xs text-black/65 leading-relaxed">
                  Multi-location governance, custom infrastructure, and private knowledge and data
                  deployments scoped around your organization.
                </p>
              </div>
              <a
                href="#contact"
                className="text-xs font-medium text-nx-accent hover:underline underline-offset-4"
              >
                Talk to Sales →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONSULTATION FORM ───────────────────────────────────────────────── */}
      <ConsultationForm
        title="Find the right Nexus setup for your business."
        subtitle="Tell us about your team, tools, and privacy needs. We'll walk you through whether Cloud, Edge, or Enterprise fits best."
      />

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
