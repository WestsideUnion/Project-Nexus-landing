"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, ArrowRight, Sparkles, Cpu, Bot, Layers, Users, Workflow, Building2, Rocket, ShieldCheck, BookOpen, FlaskConical, TrendingUp } from "lucide-react"
import { NexusWordmark } from "@/components/nexus-icons/nexus-icons"
import { INDUSTRIES_DATA } from "@/lib/site-data"

type DropdownKey = "products" | "solutions" | "industries" | "insights" | null

const NAV_STYLE = {
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  background: "rgba(245,245,247,0.82)",
  boxShadow: "0 8px 32px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)",
} as const

const PANEL_STYLE = {
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  background: "rgba(255,255,255,0.96)",
  boxShadow: "0 20px 50px rgba(0,0,0,0.10), 0 4px 12px rgba(0,0,0,0.04)",
} as const

const SOLUTIONS_ITEMS = [
  {
    label: "Nexus Intelligence",
    desc: "Industry-focused AI, evolving business knowledge, and flexible model orchestration.",
    href: "/solutions/nexus-intelligence",
    icon: Cpu,
  },
  {
    label: "Team Access & Permissions",
    desc: "Extend Nexus to authorized employees with role-based controls on Edge and Enterprise.",
    href: "/team-access",
    icon: ShieldCheck,
  },
  {
    label: "How Nexus Helps",
    desc: "Everyday business challenges, missed calls, and practical outcomes.",
    href: "/#how-it-helps",
    icon: Sparkles,
  },
  {
    label: "How It Works",
    desc: "Three-step managed onboarding, 1-tap approvals, and multi-location rollups.",
    href: "/how-it-works",
    icon: Workflow,
  },
  {
    label: "AI Team & Workflows",
    desc: "One Nexus assistant backed by seven specialized business workflows.",
    href: "/#ai-team",
    icon: Users,
  },
  {
    label: "Business Automation",
    desc: "Connect your existing software, calendars, POS, and channels.",
    href: "/connections",
    icon: Layers,
  },
]

const INSIGHTS_ITEMS = [
  {
    label: "All Insights",
    desc: "The complete editorial publication from Nexus Research across technical notes and business analysis.",
    href: "/insights",
    icon: BookOpen,
    badge: "Publication",
  },
  {
    label: "Nexus Research Notes",
    desc: "Technical research, architecture evaluations, systems benchmarks, and applied AI notes.",
    href: "/insights/research-notes",
    icon: FlaskConical,
    badge: "Technical",
  },
  {
    label: "Nexus Business Insights",
    desc: "Operational strategy, industry economics, and practical deployment analysis for business leaders.",
    href: "/insights/business-insights",
    icon: TrendingUp,
    badge: "Strategy",
  },
] as const

export function MobileNav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [desktopMenu, setDesktopMenu] = useState<DropdownKey>(null)
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>("products")
  const pathname = usePathname()
  const navRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const closeAll = () => {
    setMobileOpen(false)
    setDesktopMenu(null)
  }

  // Close menus on route change
  useEffect(() => {
    closeAll()
  }, [pathname])

  // Close on Escape key or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDesktopMenu(null)
        setMobileOpen(false)
      }
    }
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setDesktopMenu(null)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const openDesktopMenu = (key: DropdownKey) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setDesktopMenu(key)
  }

  const scheduleCloseDesktopMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = setTimeout(() => {
      setDesktopMenu(null)
    }, 140)
  }

  const toggleDesktopMenu = (key: Exclude<DropdownKey, null>) => {
    setDesktopMenu((prev) => (prev === key ? null : key))
  }

  const toggleMobileAccordion = (key: Exclude<DropdownKey, null>) => {
    setMobileAccordion((prev) => (prev === key ? null : key))
  }

  const contactHref =
    pathname === "/connections" ||
      pathname === "/" ||
      pathname === "/nexus-sense" ||
      pathname === "/nexus-bot" ||
      pathname === "/solutions/nexus-intelligence" ||
      pathname === "/team-access" ||
      pathname === "/how-it-works"
      ? "#contact"
      : "/#contact"

  const isProductsActive =
    pathname === "/nexus-edge" || pathname === "/nexus-sense" || pathname === "/nexus-bot"
  const isSolutionsActive =
    pathname.startsWith("/solutions") || pathname === "/team-access" || pathname === "/how-it-works"
  const isIndustriesActive =
    pathname.startsWith("/industries") || pathname === "/start-business-canada"
  const isInsightsActive = pathname.startsWith("/insights")

  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <div ref={navRef} className="pointer-events-auto w-full max-w-5xl relative">
        {/* Main bar */}
        <nav
          className="flex items-center justify-between px-5 sm:px-6 py-3 rounded-2xl border border-black/8"
          style={NAV_STYLE}
          aria-label="Main Navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={closeAll}
            className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 rounded-lg p-1 shrink-0"
            aria-label="Nexus Home"
          >
            <NexusWordmark className="h-2.5 w-auto text-nx-ink/80 group-hover:text-nx-ink transition-colors" />
          </Link>

          {/* Desktop Primary Links: Products | Solutions | Industries | Integrations | Insights | Pricing */}
          <div className="hidden md:flex items-center gap-0.5 lg:gap-1.5">
            {/* Products */}
            <div
              onMouseEnter={() => openDesktopMenu("products")}
              onMouseLeave={scheduleCloseDesktopMenu}
            >
              <button
                type="button"
                onClick={() => toggleDesktopMenu("products")}
                aria-expanded={desktopMenu === "products"}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 text-xs lg:text-sm transition-colors duration-200 tracking-wide whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 rounded-lg px-2 lg:px-2.5 py-1.5 cursor-pointer ${isProductsActive || desktopMenu === "products"
                  ? "text-nx-ink font-medium bg-black/6"
                  : "text-black/70 hover:text-black hover:bg-black/4"
                  }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${desktopMenu === "products" ? "rotate-180" : ""
                    }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Solutions */}
            <div
              onMouseEnter={() => openDesktopMenu("solutions")}
              onMouseLeave={scheduleCloseDesktopMenu}
            >
              <button
                type="button"
                onClick={() => toggleDesktopMenu("solutions")}
                aria-expanded={desktopMenu === "solutions"}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 text-xs lg:text-sm transition-colors duration-200 tracking-wide whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 rounded-lg px-2 lg:px-2.5 py-1.5 cursor-pointer ${isSolutionsActive || desktopMenu === "solutions"
                  ? "text-nx-ink font-medium bg-black/6"
                  : "text-black/70 hover:text-black hover:bg-black/4"
                  }`}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${desktopMenu === "solutions" ? "rotate-180" : ""
                    }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Industries */}
            <div
              onMouseEnter={() => openDesktopMenu("industries")}
              onMouseLeave={scheduleCloseDesktopMenu}
            >
              <button
                type="button"
                onClick={() => toggleDesktopMenu("industries")}
                aria-expanded={desktopMenu === "industries"}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 text-xs lg:text-sm transition-colors duration-200 tracking-wide whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 rounded-lg px-2 lg:px-2.5 py-1.5 cursor-pointer ${isIndustriesActive || desktopMenu === "industries"
                  ? "text-nx-ink font-medium bg-black/6"
                  : "text-black/70 hover:text-black hover:bg-black/4"
                  }`}
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${desktopMenu === "industries" ? "rotate-180" : ""
                    }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Integrations */}
            <Link
              href="/connections"
              onClick={closeAll}
              aria-current={pathname === "/connections" ? "page" : undefined}
              className={`text-xs lg:text-sm transition-colors duration-200 tracking-wide whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 rounded-lg px-2 lg:px-2.5 py-1.5 ${pathname === "/connections"
                ? "text-nx-ink font-medium bg-black/6"
                : "text-black/70 hover:text-black hover:bg-black/4"
                }`}
            >
              Integrations
            </Link>

            {/* Insights */}
            <div
              onMouseEnter={() => openDesktopMenu("insights")}
              onMouseLeave={scheduleCloseDesktopMenu}
            >
              <button
                type="button"
                onClick={() => toggleDesktopMenu("insights")}
                aria-expanded={desktopMenu === "insights"}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 text-xs lg:text-sm transition-colors duration-200 tracking-wide whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 rounded-lg px-2 lg:px-2.5 py-1.5 cursor-pointer ${isInsightsActive || desktopMenu === "insights"
                  ? "text-nx-ink font-medium bg-black/6"
                  : "text-black/70 hover:text-black hover:bg-black/4"
                  }`}
              >
                <span>Insights</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${desktopMenu === "insights" ? "rotate-180" : ""
                    }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Pricing */}
            <Link
              href="/pricing"
              onClick={closeAll}
              aria-current={pathname === "/pricing" ? "page" : undefined}
              className={`text-xs lg:text-sm transition-colors duration-200 tracking-wide whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 rounded-lg px-2 lg:px-2.5 py-1.5 ${pathname === "/pricing"
                ? "text-nx-ink font-medium bg-black/6"
                : "text-black/70 hover:text-black hover:bg-black/4"
                }`}
            >
              Pricing
            </Link>
          </div>

          {/* Book a Demo CTA & Mobile Burger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={contactHref}
              onClick={closeAll}
              className="text-xs px-4 py-2 rounded-xl bg-nx-accent text-nx-accent-text hover:bg-nx-accent-hover hover:shadow-sm active:scale-[0.98] transition-all duration-200 tracking-wider whitespace-nowrap hidden md:block uppercase font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
            >
              Book a Demo
            </Link>

            {/* Burger — mobile only (44x44 tap target) */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden flex flex-col justify-center items-center w-11 h-11 gap-[5px] rounded-xl hover:bg-black/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <span
                className="block h-0.5 bg-black/75 transition-all duration-300 origin-center"
                style={{
                  width: "18px",
                  transform: mobileOpen ? "translateY(7px) rotate(45deg)" : "none",
                }}
              />
              <span
                className="block h-0.5 bg-black/75 transition-all duration-300"
                style={{
                  width: "18px",
                  opacity: mobileOpen ? 0 : 1,
                  transform: mobileOpen ? "scaleX(0)" : "none",
                }}
              />
              <span
                className="block h-0.5 bg-black/75 transition-all duration-300 origin-center"
                style={{
                  width: "18px",
                  transform: mobileOpen ? "translateY(-7px) rotate(-45deg)" : "none",
                }}
              />
            </button>
          </div>
        </nav>

        {/* ── DESKTOP MEGA-MENU PANELS ──────────────────────────────────────── */}
        {desktopMenu && (
          <div
            className="hidden md:block mt-2 rounded-2xl border border-black/8 p-5"
            style={PANEL_STYLE}
            onMouseEnter={() => openDesktopMenu(desktopMenu)}
            onMouseLeave={scheduleCloseDesktopMenu}
            role="region"
            aria-label={`${desktopMenu} menu`}
          >
            {desktopMenu === "products" && (
              <div className="grid grid-cols-12 gap-5">
                {/* Available Now: Nexus Platform */}
                <div className="col-span-5 rounded-xl bg-nx-alt border border-black/6 p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-black/50">
                        Available Now
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200/80">
                        Managed Service
                      </span>
                    </div>
                    <Link
                      href="/pricing"
                      onClick={closeAll}
                      className="group block focus:outline-none"
                    >
                      <div className="text-base font-medium text-nx-ink group-hover:text-nx-accent transition-colors flex items-center gap-1.5">
                        <span>Nexus Platform</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                      </div>
                      <p className="text-xs text-black/65 mt-1 leading-relaxed">
                        The core managed AI business platform—answering calls, organizing follow-ups, and coordinating workflows.
                      </p>
                    </Link>
                  </div>

                  <div className="mt-4 pt-3 border-t border-black/6 flex flex-wrap gap-2">
                    <Link
                      href="/pricing"
                      onClick={closeAll}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white border border-black/8 text-nx-ink hover:border-black/20 transition-colors"
                    >
                      Nexus Cloud
                    </Link>
                    <Link
                      href="/nexus-edge"
                      onClick={closeAll}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white border border-black/8 text-nx-ink hover:border-black/20 transition-colors"
                    >
                      Nexus Edge
                    </Link>
                    <Link
                      href="/pricing"
                      onClick={closeAll}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white border border-black/8 text-nx-ink hover:border-black/20 transition-colors"
                    >
                      Nexus Enterprise
                    </Link>
                  </div>
                </div>

                {/* Future Products: Nexus Sense & Nexus Bot */}
                <div className="col-span-7 flex flex-col gap-3">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-black/45 px-1">
                    In Development — Physical AI Ecosystem
                  </div>

                  <Link
                    href="/nexus-sense"
                    onClick={closeAll}
                    className="group p-3.5 rounded-xl border border-black/7 hover:border-black/20 hover:bg-nx-alt transition-all flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-nx-alt group-hover:bg-white border border-black/6 flex items-center justify-center shrink-0">
                      <Cpu className="w-4 h-4 text-sky-700" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-nx-ink group-hover:text-nx-accent transition-colors">
                          Nexus Sense
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200/80 shrink-0">
                          Closed Beta
                        </span>
                      </div>
                      <p className="text-xs text-black/60 mt-0.5 leading-relaxed">
                        Intelligent connected sensing products designed to link physical spaces with business workflows.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/nexus-bot"
                    onClick={closeAll}
                    className="group p-3.5 rounded-xl border border-black/7 hover:border-black/20 hover:bg-nx-alt transition-all flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-nx-alt group-hover:bg-white border border-black/6 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-purple-700" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-nx-ink group-hover:text-nx-accent transition-colors">
                          Nexus Bot
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200/80 shrink-0">
                          Closed Beta
                        </span>
                      </div>
                      <p className="text-xs text-black/60 mt-0.5 leading-relaxed">
                        Physical AI and business robotics exploring practical assistance for real-world operations.
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            )}

            {desktopMenu === "solutions" && (
              <div className="grid grid-cols-2 gap-3">
                {SOLUTIONS_ITEMS.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeAll}
                      className="group p-3.5 rounded-xl border border-black/6 hover:border-black/15 hover:bg-nx-alt transition-all flex items-start gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-nx-alt group-hover:bg-white border border-black/6 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-nx-ink/75" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-nx-ink group-hover:text-nx-accent transition-colors">
                          {item.label}
                        </div>
                        <p className="text-xs text-black/60 mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}

            {desktopMenu === "industries" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-black/6 pb-3">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-black/60" aria-hidden="true" />
                    <span className="text-xs font-medium text-nx-ink">Industries We Serve</span>
                  </div>
                  <Link
                    href="/industries"
                    onClick={closeAll}
                    className="text-xs font-medium text-nx-accent hover:underline underline-offset-4"
                  >
                    View all industries →
                  </Link>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {INDUSTRIES_DATA.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/industries/${ind.slug}`}
                      onClick={closeAll}
                      className="px-3 py-2 rounded-lg text-xs text-black/75 hover:text-nx-ink hover:bg-nx-alt transition-colors border border-transparent hover:border-black/6 truncate"
                    >
                      {ind.shortName}
                    </Link>
                  ))}
                </div>

                {/* For Founders subcategory */}
                <Link
                  href="/start-business-canada"
                  onClick={closeAll}
                  className="group p-3.5 rounded-xl bg-nx-alt border border-black/7 hover:border-black/20 transition-all flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-black/6 flex items-center justify-center shrink-0">
                      <Rocket className="w-4 h-4 text-nx-accent" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-nx-ink flex items-center gap-2">
                        <span>For Founders — Start Your Business (Canada)</span>
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider bg-nx-accent-soft text-nx-accent">
                          Launchpath
                        </span>
                      </div>
                      <p className="text-[11px] text-black/60 mt-0.5">
                        Guided setup, launch checklists, and early operations for new Canadian founders.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-black/45 group-hover:text-nx-ink group-hover:translate-x-0.5 transition-all shrink-0" aria-hidden="true" />
                </Link>
              </div>
            )}

            {desktopMenu === "insights" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-black/6 pb-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-black/60" aria-hidden="true" />
                    <span className="text-xs font-medium text-nx-ink">
                      Nexus Insights — Official Editorial Publication
                    </span>
                  </div>
                  <Link
                    href="/insights"
                    onClick={closeAll}
                    className="text-xs font-medium text-nx-accent hover:underline underline-offset-4"
                  >
                    Explore All Insights →
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {INSIGHTS_ITEMS.map((item) => {
                    const Icon = item.icon
                    const isCurrent = pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`group p-4 rounded-xl border transition-all flex flex-col justify-between gap-3 ${isCurrent
                          ? "border-black/20 bg-nx-alt"
                          : "border-black/7 hover:border-black/20 hover:bg-nx-alt"
                          }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="w-8 h-8 rounded-lg bg-nx-alt group-hover:bg-white border border-black/6 flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4 text-nx-ink/75" aria-hidden="true" />
                            </div>
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider bg-black/4 text-black/60">
                              {item.badge}
                            </span>
                          </div>
                          <div>
                            <div className="text-sm font-medium text-nx-ink group-hover:text-nx-accent transition-colors">
                              {item.label}
                            </div>
                            <p className="text-xs text-black/60 mt-1 leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                        <div className="inline-flex items-center gap-1 text-[11px] font-medium text-black/55 group-hover:text-nx-accent transition-colors">
                          <span>Read publication</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── MOBILE DRAWER ────────────────────────────────────────────────── */}
        {mobileOpen && (
          <div
            className="md:hidden mt-2 rounded-2xl border border-black/8 px-3 py-3 shadow-xl max-h-[80vh] overflow-y-auto"
            style={PANEL_STYLE}
            role="region"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col gap-1">
              {/* Products Accordion */}
              <div className="rounded-xl border border-black/6 bg-nx-alt/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleMobileAccordion("products")}
                  aria-expanded={mobileAccordion === "products"}
                  className="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between text-sm font-medium text-nx-ink text-left"
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`w-4 h-4 text-black/60 transition-transform ${mobileAccordion === "products" ? "rotate-180" : ""
                      }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileAccordion === "products" && (
                  <div className="px-3 pb-3 flex flex-col gap-1.5 border-t border-black/5 pt-2">
                    <Link
                      href="/pricing"
                      onClick={closeAll}
                      className="min-h-[44px] px-3 py-2 rounded-lg bg-white border border-black/6 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-xs font-medium text-nx-ink">Nexus Platform</div>
                        <div className="text-[11px] text-black/55">Cloud, Edge &amp; Enterprise</div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase bg-emerald-50 text-emerald-800 border border-emerald-200/80">
                        Available
                      </span>
                    </Link>
                    <Link
                      href="/nexus-sense"
                      onClick={closeAll}
                      className="min-h-[44px] px-3 py-2 rounded-lg bg-white border border-black/6 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-xs font-medium text-nx-ink">Nexus Sense</div>
                        <div className="text-[11px] text-black/55">Intelligent connected sensing</div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase bg-amber-50 text-amber-800 border border-amber-200/80">
                        Closed Beta
                      </span>
                    </Link>
                    <Link
                      href="/nexus-bot"
                      onClick={closeAll}
                      className="min-h-[44px] px-3 py-2 rounded-lg bg-white border border-black/6 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-xs font-medium text-nx-ink">Nexus Bot</div>
                        <div className="text-[11px] text-black/55">Physical AI &amp; business robotics</div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase bg-amber-50 text-amber-800 border border-amber-200/80">
                        Closed Beta
                      </span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Solutions Accordion */}
              <div className="rounded-xl border border-black/6 bg-nx-alt/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleMobileAccordion("solutions")}
                  aria-expanded={mobileAccordion === "solutions"}
                  className="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between text-sm font-medium text-nx-ink text-left"
                >
                  <span>Solutions</span>
                  <ChevronDown
                    className={`w-4 h-4 text-black/60 transition-transform ${mobileAccordion === "solutions" ? "rotate-180" : ""
                      }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileAccordion === "solutions" && (
                  <div className="px-3 pb-3 flex flex-col gap-1 border-t border-black/5 pt-2">
                    {SOLUTIONS_ITEMS.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={closeAll}
                        className="min-h-[44px] px-3 py-2 rounded-lg text-xs text-black/75 hover:text-nx-ink hover:bg-white flex items-center"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Industries Accordion */}
              <div className="rounded-xl border border-black/6 bg-nx-alt/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleMobileAccordion("industries")}
                  aria-expanded={mobileAccordion === "industries"}
                  className="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between text-sm font-medium text-nx-ink text-left"
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`w-4 h-4 text-black/60 transition-transform ${mobileAccordion === "industries" ? "rotate-180" : ""
                      }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileAccordion === "industries" && (
                  <div className="px-3 pb-3 flex flex-col gap-1 border-t border-black/5 pt-2">
                    <Link
                      href="/industries"
                      onClick={closeAll}
                      className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium text-nx-accent hover:bg-white flex items-center"
                    >
                      All Industries →
                    </Link>
                    {INDUSTRIES_DATA.map((ind) => (
                      <Link
                        key={ind.slug}
                        href={`/industries/${ind.slug}`}
                        onClick={closeAll}
                        className="min-h-[44px] px-3 py-2 rounded-lg text-xs text-black/75 hover:text-nx-ink hover:bg-white flex items-center"
                      >
                        {ind.shortName}
                      </Link>
                    ))}
                    <Link
                      href="/start-business-canada"
                      onClick={closeAll}
                      className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium text-nx-ink bg-white border border-black/6 flex items-center justify-between mt-1"
                    >
                      <span>For Founders (Canada)</span>
                      <span className="text-[10px] font-mono uppercase text-nx-accent">Launchpath</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Direct Links & Insights Accordion */}
              <Link
                href="/connections"
                onClick={closeAll}
                className={`min-h-[44px] px-4 py-2.5 text-sm rounded-xl flex items-center transition-colors ${pathname === "/connections"
                  ? "text-nx-ink font-medium bg-black/6"
                  : "text-black/80 hover:text-black hover:bg-black/4"
                  }`}
              >
                Integrations
              </Link>

              {/* Insights Accordion (positioned before Pricing) */}
              <div className="rounded-xl border border-black/6 bg-nx-alt/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleMobileAccordion("insights")}
                  aria-expanded={mobileAccordion === "insights"}
                  className="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between text-sm font-medium text-nx-ink text-left"
                >
                  <span>Insights</span>
                  <ChevronDown
                    className={`w-4 h-4 text-black/60 transition-transform ${mobileAccordion === "insights" ? "rotate-180" : ""
                      }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileAccordion === "insights" && (
                  <div className="px-3 pb-3 flex flex-col gap-1 border-t border-black/5 pt-2">
                    {INSIGHTS_ITEMS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={`min-h-[44px] px-3 py-2 rounded-lg text-xs flex flex-col justify-center transition-colors ${pathname === item.href
                          ? "bg-white text-nx-ink font-medium border border-black/8"
                          : "text-black/75 hover:text-nx-ink hover:bg-white"
                          }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/pricing"
                onClick={closeAll}
                className={`min-h-[44px] px-4 py-2.5 text-sm rounded-xl flex items-center transition-colors ${pathname === "/pricing"
                  ? "text-nx-ink font-medium bg-black/6"
                  : "text-black/80 hover:text-black hover:bg-black/4"
                  }`}
              >
                Pricing
              </Link>

              {/* Mobile CTA */}
              <div className="mt-2 pt-2 border-t border-black/6">
                <Link
                  href={contactHref}
                  onClick={closeAll}
                  className="block w-full min-h-[44px] text-center text-xs px-4 py-3 rounded-xl bg-nx-accent text-nx-accent-text hover:bg-nx-accent-hover active:scale-[0.98] transition-all duration-200 tracking-wider uppercase font-medium shadow-xs"
                >
                  Book a Demo
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
