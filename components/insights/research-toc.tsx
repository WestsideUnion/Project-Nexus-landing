"use client"

import React, { useEffect, useState } from "react"
import { ChevronDown, List } from "lucide-react"
import type { TocHeading } from "@/sanity/lib/toc"

interface ResearchTocProps {
  headings: TocHeading[]
  hasReferences?: boolean
}

export function ResearchToc({ headings, hasReferences = false }: ResearchTocProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "")
  const [mobileOpen, setMobileOpen] = useState(false)

  const items: Array<{ id: string; text: string; level: 2 | 3 }> = [
    ...headings,
    ...(hasReferences
      ? [{ id: "references", text: "References & Original Sources", level: 2 as const }]
      : []),
  ]

  useEffect(() => {
    if (items.length === 0) return

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: "-112px 0px -65% 0px", threshold: 0 }
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [items.length])

  if (items.length < 2) return null

  return (
    <>
      {/* Mobile / Tablet compact disclosure */}
      <div className="lg:hidden mb-8 rounded-xl border border-black/10 bg-nx-alt/60 overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="w-full min-h-[44px] px-4 py-3 flex items-center justify-between text-xs font-medium text-nx-ink cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <List className="w-3.5 h-3.5 text-black/60" aria-hidden="true" />
            <span>On this page ({items.length})</span>
          </span>
          <ChevronDown
            className={`w-4 h-4 text-black/55 transition-transform ${
              mobileOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {mobileOpen && (
          <nav
            aria-label="Table of contents"
            className="px-4 pb-3 pt-1 border-t border-black/8"
          >
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-1.5 text-xs leading-snug transition-colors ${
                      item.level === 3 ? "pl-4 text-black/60" : "text-nx-ink-2 font-medium"
                    } hover:text-nx-accent`}
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      {/* Desktop sticky rail */}
      <nav
        aria-label="Table of contents"
        className="hidden lg:block sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-4"
      >
        <div className="text-xs font-medium text-nx-ink pb-3 border-b border-black/10 mb-3">
          Contents
        </div>
        <ul className="space-y-1 border-l border-black/10">
          {items.map((item) => {
            const isActive = activeId === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`block -ml-px border-l py-1.5 pr-2 text-xs leading-snug transition-colors ${
                    item.level === 3 ? "pl-5" : "pl-3.5"
                  } ${
                    isActive
                      ? "border-nx-accent text-nx-ink font-medium"
                      : "border-transparent text-black/60 hover:text-nx-ink hover:border-black/25"
                  }`}
                >
                  {item.text}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
