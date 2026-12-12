import React from "react"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Cpu,
  Network,
  Sparkles,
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
  NexusAgentCollaborationVisual,
} from "@/components/nexus-visuals/nexus-intelligence-diagrams"
import { AiLandscapeComparison } from "@/components/nexus-visuals/ai-landscape-comparison"

export const metadata: Metadata = {
  title: "Nexus Intelligence | Nexus by Westside Union",
  description:
    "Nexus combines its own AI, ready-to-use industry knowledge, and the flexibility to work with leading AI models and supported external agents—all within one managed business ecosystem.",
}

const HERO_PILLARS = [
  {
    icon: Sparkles,
    title: "Nexus Research AI",
    desc: "Two configurations of our own model family: local 4B on Nexus Bot and remote 753B for complex tasks.",
  },
  {
    icon: BookOpen,
    title: "Nexus Industry Knowledge",
    badge: "Available — Edge & Enterprise",
    desc: "Ready-to-use industry knowledge for Edge and Enterprise, plus optional on-site private data storage.",
  },
  {
    icon: Cpu,
    title: "Nexus AI Orchestrator",
    desc: "Coordinates Nexus Research AI with approved external models and optional owner-connected APIs.",
  },
  {
    icon: Network,
    title: "External Agent Collaboration",
    desc: "Designed to coordinate tasks with supported external agents when authorized.",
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
              Nexus combines its own AI, ready-to-use industry knowledge, and the flexibility to
              work with leading AI models and supported external agents—all within one managed
              business ecosystem.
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
                    alt="Nexus official logo"
                    width={26}
                    height={26}
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="text-sm font-medium text-nx-ink">Inside Nexus Intelligence</div>
                  <div className="text-xs text-black/55">
                    One managed ecosystem connecting models, knowledge &amp; agents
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
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-8 h-8 rounded-xl bg-nx-accent-soft border border-nx-accent/20 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                        </div>
                        {"badge" in item && item.badge && (
                          <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-semibold">
                            Available
                          </span>
                        )}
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

      {/* ── 2. NEXUS RESEARCH AI (4B & 753B) ───────────────────────────────── */}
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
              Two configurations of Nexus&apos;s own AI model family: the locally operated 4B model
              used in Nexus Bot and the larger 753B configuration for complex reasoning and
              advanced industry tasks.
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
                <strong>Model family &amp; registry governance:</strong> Nexus Research AI is our
                own model family featuring a compact 4B local configuration and a larger 753B remote
                configuration. Model identifiers, training provenance, evaluation records, and
                production deployment status are tracked in our internal model registry.
              </p>
              <p>
                <strong>On-robot safety independence:</strong> The 4B model supports responsive
                local AI tasks on Nexus Bot and can operate in parallel with remote 753B reasoning
                via the orchestrator. The 753B model does not run on embedded robot hardware, and
                local robot motion and emergency safety remain independent of AI availability.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* ── 3. NEXUS INDUSTRY KNOWLEDGE & PRIVATE DATA LIBRARY ─────────────── */}
      <section
        id="knowledge-library"
        className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Tag>NEXUS INDUSTRY KNOWLEDGE</Tag>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-semibold">
                AVAILABLE — EDGE &amp; ENTERPRISE
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Industry knowledge, ready when your business needs it.
            </h2>
            <p className="text-sm text-black/68 leading-relaxed">
              Nexus brings specialized industry knowledge into your business AI environment, helping
              your team work with relevant professional references, procedures, and information—plus
              optional on-site Private Data Library storage for confidential company files.
            </p>
          </div>

          <NexusKnowledgePrivacyVisual />

          <details className="group rounded-2xl bg-white border border-black/7 overflow-hidden">
            <summary className="list-none cursor-pointer px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-nx-alt/60 transition-colors">
              <span className="text-xs sm:text-sm font-medium text-nx-ink">
                Coverage, privacy separation &amp; professional advice boundaries
              </span>
              <ChevronDown
                className="w-4 h-4 text-black/50 transition-transform duration-200 group-open:rotate-180 shrink-0"
                aria-hidden="true"
              />
            </summary>
            <div className="px-5 pb-5 pt-3 border-t border-black/6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-black/65 leading-relaxed">
              <p>
                <strong>Two separate libraries:</strong> Nexus Industry Knowledge (Nexus-maintained
                collections available exclusively on Edge and Enterprise) and Nexus Private Data
                Library (your own confidential documents stored in an optional on-site environment)
                have separate ownership, access, retention, and privacy policies. Individual
                industry collections vary in coverage, jurisdictions, and update schedules.
              </p>
              <p>
                <strong>Local storage &amp; professional scope:</strong> Standard hosted Nexus Edge
                does not require on-site equipment; local-only and offline capabilities depend on
                the deployed configuration, and external model access to private data requires
                explicit authorization. Reference collections assist research and preparation—they
                do not replace licensed lawyers, accountants, tax advisers, or clinicians.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* ── 4. NEXUS AI ORCHESTRATOR ───────────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-white border-b border-black/6">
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
              Coordinates suitable Nexus and third-party models—including supported models from
              OpenAI, Anthropic, Google, and xAI—supports customer-provided API connections where
              available, and enables authorized collaboration with supported external agents.
            </p>
          </div>

          <NexusOrchestratorVisual />

          <details className="group rounded-2xl bg-nx-alt border border-black/7 overflow-hidden">
            <summary className="list-none cursor-pointer px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-black/[0.02] transition-colors">
              <span className="text-xs sm:text-sm font-medium text-nx-ink">
                More on Bring Your Own AI API, billing &amp; provider availability
              </span>
              <ChevronDown
                className="w-4 h-4 text-black/50 transition-transform duration-200 group-open:rotate-180 shrink-0"
                aria-hidden="true"
              />
            </summary>
            <div className="px-5 pb-5 pt-3 border-t border-black/6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-black/65 leading-relaxed">
              <p>
                <strong>Optional &amp; tenant-scoped:</strong> Connecting your own external AI API
                is optional—Nexus includes managed AI out of the box. Customer API credentials are
                protected per tenant, and external usage charges, permissions, and provider
                availability vary by plan and provider account.
              </p>
              <p>
                <strong>Separate from consumer plans:</strong> Business API credentials are separate
                from personal subscriptions such as ChatGPT Plus or Claude Pro, and do not
                automatically grant access to standalone agent products like Dots or Duet.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* ── 5. NEXUS AI AGENT COLLABORATION ────────────────────────────────── */}
      <section
        id="agent-collaboration"
        className="py-20 sm:py-24 px-6 md:px-12 lg:px-20 bg-nx-alt border-b border-black/6 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="max-w-2xl space-y-3">
            <Tag>AI AGENT COLLABORATION</Tag>
            <h2
              className="text-3xl sm:text-4xl font-light text-nx-ink tracking-tight"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              Your AI agents can work together.
            </h2>
            <p className="text-sm text-black/68 leading-relaxed">
              Already using other AI agents? Nexus is designed to coordinate with supported tools
              and agents, allowing businesses to share tasks, exchange results, and organize work
              through one managed ecosystem.
            </p>
          </div>

          <NexusAgentCollaborationVisual />
        </div>
      </section>

      {/* ── 6. AI PRODUCT LANDSCAPE (PRICING-STYLE WITH OFFICIAL LOGOS) ────── */}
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
                  Owner-only managed AI workspace.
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
                  Dedicated capacity, Industry Knowledge &amp; private data options.
                </h3>
                <p className="text-xs text-black/68 leading-relaxed">
                  Hosted and managed by Westside Union (no mandatory local hardware) with dedicated
                  capacity, available Nexus Industry Knowledge, planned employee access controls,
                  and optional on-site private data configurations.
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
                  Advanced organization permissions &amp; custom private deployments.
                </h3>
                <p className="text-xs text-black/65 leading-relaxed">
                  Multi-location requirements, available industry knowledge, advanced organization
                  permissions, and customized private data deployments.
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
        subtitle="Tell us about your team, tools, and knowledge needs. We'll walk you through whether Cloud, Edge, or Enterprise fits best."
      />

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
