"use client"

import React, { useEffect, useState } from "react"
import { Maximize2, X } from "lucide-react"

interface FigureLightboxProps {
  src: string
  alt: string
  caption?: string
  title?: string
  children: React.ReactNode
}

export function FigureLightbox({
  src,
  alt,
  caption,
  title,
  children,
}: FigureLightboxProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={title ? `Enlarge ${title}` : `Enlarge image: ${alt}`}
        className="group/zoom block w-full text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-nx-accent/50"
      >
        {children}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title || alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-8"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] rounded-2xl bg-white border border-black/15 shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-black/10 bg-nx-alt/65">
              <div className="flex items-center gap-2 min-w-0">
                <Maximize2 className="w-3.5 h-3.5 text-black/50 shrink-0" aria-hidden="true" />
                <span className="text-xs font-medium text-nx-ink truncate">
                  {title || alt}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close enlarged figure"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-black/12 bg-white text-black/70 hover:text-nx-ink hover:border-black/30 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-4 sm:p-6 bg-white flex items-center justify-center">
              <img
                src={src}
                alt={alt}
                className="max-w-full max-h-[72vh] w-auto h-auto object-contain"
              />
            </div>

            {caption && (
              <div className="px-5 py-3.5 border-t border-black/10 bg-nx-alt/40 text-xs text-black/70 leading-relaxed">
                {caption}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
