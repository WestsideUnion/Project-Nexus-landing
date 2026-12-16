import React from "react"
import Link from "next/link"
import Image from "next/image"
import { NexusWordmark } from "@/components/nexus-icons/nexus-icons"

const FOOTER_GROUPS = [
  {
    title: "Products",
    links: [
      { label: "Nexus Platform", href: "/pricing" },
      { label: "Nexus Sense", href: "/nexus-sense", badge: "Beta" },
      { label: "Nexus Bot", href: "/nexus-bot", badge: "Beta" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Nexus Intelligence", href: "/solutions/nexus-intelligence" },
      { label: "Team Access", href: "/team-access" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Industries", href: "/industries" },
      { label: "Integrations", href: "/connections" },
      { label: "Pricing", href: "/pricing" },
      { label: "For Founders", href: "/start-business-canada" },
    ],
  },
  {
    title: "Company & Resources",
    links: [
      { label: "All Insights", href: "/insights" },
      { label: "Nexus Research Notes", href: "/insights/research-notes" },
      { label: "Nexus Business Insights", href: "/insights/business-insights" },
      { label: "About / Westside Union", href: "/#trust-and-faq" },
      { label: "Research & Development", href: "/nexus-bot" },
      { label: "FAQs", href: "/faq" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
] as const

export function SiteFooter() {
  return (
    <footer className="py-14 px-6 md:px-12 lg:px-20 border-t border-black/6 bg-nx-alt text-nx-ink">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand column */}
        <div className="md:col-span-4 space-y-3">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <Image src="/nexus-logo.svg" alt="Nexus logo" width={36} height={36} className="object-contain" />
            <NexusWordmark className="h-2.5 w-auto text-nx-ink/75 group-hover:text-nx-ink transition-colors" />
          </Link>
          <p className="text-[11px] text-black/65 tracking-widest font-mono">
            A Westside Union product
          </p>
          <p className="text-xs text-black/60 leading-relaxed max-w-xs">
            Managed AI business assistant, workflows, and future Physical AI ecosystem built for everyday business operations.
          </p>
        </div>

        {/* Link groups */}
        <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title} className="space-y-3">
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-black/50 font-semibold">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs text-black/70 hover:text-nx-ink transition-colors"
                    >
                      <span>{item.label}</span>
                      {"badge" in item && item.badge && (
                        <span className="px-1.5 py-0.5 rounded-full text-[9px] font-mono uppercase bg-amber-50 text-amber-800 border border-amber-200/80">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-black/6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-black/65">
        <span>© 2026 Westside Union. Nexus is a Westside Union product. All rights reserved.</span>
        <span>Toronto, Ontario, Canada</span>
      </div>
    </footer>
  )
}
