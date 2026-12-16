"use client"

import React, { useState } from "react"
import { Check, Link2, Mail, Share2 } from "lucide-react"

interface ShareActionsProps {
  title: string
  url: string
  compact?: boolean
}

export function ShareActions({ title, url, compact = false }: ShareActionsProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
  const xHref = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`
  const mailHref = `mailto:?subject=${encodedTitle}&body=${encodeURIComponent(`${title}\n\n${url}`)}`

  const buttonClass = compact
    ? "inline-flex items-center justify-center gap-1.5 min-h-[38px] min-w-[38px] px-2.5 rounded-lg border border-black/10 bg-white text-xs text-black/70 hover:text-nx-ink hover:border-black/25 hover:bg-nx-alt/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-nx-accent/40 cursor-pointer whitespace-nowrap"
    : "inline-flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] px-3 rounded-lg border border-black/10 bg-white text-xs text-black/70 hover:text-nx-ink hover:border-black/25 hover:bg-nx-alt/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-nx-accent/40 cursor-pointer whitespace-nowrap"

  return (
    <div
      className={`flex items-center gap-2 shrink-0 ${compact ? "flex-wrap sm:flex-nowrap" : "flex-wrap"}`}
      role="group"
      aria-label="Share this article"
    >
      {!compact && (
        <span className="inline-flex items-center gap-1.5 text-xs text-black/55 mr-1">
          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Share</span>
        </span>
      )}

      <button
        type="button"
        onClick={handleCopy}
        className={buttonClass}
        aria-label={copied ? "Article link copied" : "Copy article link"}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            <span className="text-emerald-800 font-medium">Copied</span>
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy link</span>
          </>
        )}
      </button>

      <a
        href={linkedInHref}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
        aria-label="Share on LinkedIn"
      >
        <span className="font-medium">LinkedIn</span>
      </a>

      <a
        href={xHref}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
        aria-label="Share on X"
      >
        <span className="font-medium">X</span>
      </a>

      <a
        href={mailHref}
        className={buttonClass}
        aria-label="Share via email"
      >
        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">Email</span>
      </a>
    </div>
  )
}
