"use client"

import React, { useState } from "react"
import { usePathname } from "next/navigation"
import { VisualEditing } from "next-sanity/visual-editing"
import { Eye, LogOut } from "lucide-react"

export function DraftModeBanner() {
  const pathname = usePathname()
  const [exiting, setExiting] = useState(false)

  const handleExit = () => {
    setExiting(true)
    const target = pathname?.startsWith("/insights") ? pathname : "/insights"
    window.location.href = `/api/draft-mode/disable?redirect=${encodeURIComponent(target)}`
  }

  return (
    <>
      <VisualEditing />
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] max-w-[calc(100vw-2rem)]"
      >
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-nx-ink text-white shadow-xl border border-white/15 text-xs">
          <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-amber-300 shrink-0">
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            Draft Preview
          </span>
          <span className="text-white/75 hidden sm:inline truncate">
            Viewing unpublished Sanity content — not visible to public visitors.
          </span>
          <button
            type="button"
            onClick={handleExit}
            disabled={exiting}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-nx-ink font-medium hover:bg-white/90 transition-colors cursor-pointer disabled:opacity-60 shrink-0"
          >
            <LogOut className="w-3 h-3" aria-hidden="true" />
            <span>{exiting ? "Exiting..." : "Exit Preview"}</span>
          </button>
        </div>
      </div>
    </>
  )
}
