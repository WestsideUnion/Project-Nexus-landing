import React from "react"
import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import { urlForImage } from "@/sanity/lib/image"
import type {
  EvidenceBasis,
  InsightsArticleSummary,
  InsightsAuthor,
  InsightsReference,
} from "@/sanity/lib/types"
import { ArticleCard } from "./article-card"

export function formatEditorialDate(isoDate?: string): string {
  if (!isoDate) return ""
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) return ""
  return parsed.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "America/Toronto",
  })
}

/**
 * Turns bracketed numeric citations such as `[1]`, `[2]`, or `[1, Figure 1]`
 * into navigable links pointing to `#ref-<number>`.
 */
export function renderTextWithCitations(text: string): React.ReactNode {
  if (!text || !text.includes("[")) return text
  const parts = text.split(/(\[\d+(?:,\s*[^\]]+)?\])/g)
  if (parts.length === 1) return text

  return parts.map((part, idx) => {
    const multiMatch = part.match(/^\[(\d+(?:\s*,\s*\d+)+)\]$/)
    if (multiMatch) {
      const nums = multiMatch[1].split(",").map((n) => n.trim())
      return (
        <span key={idx} className="font-mono text-[0.88em] tabular-nums">
          [
          {nums.map((num, nIdx) => (
            <React.Fragment key={num}>
              {nIdx > 0 && ","}
              <a
                href={`#ref-${num}`}
                className="text-nx-accent hover:underline underline-offset-2"
              >
                {num}
              </a>
            </React.Fragment>
          ))}
          ]
        </span>
      )
    }
    const match = part.match(/^\[(\d+)(?:,\s*[^\]]+)?\]$/)
    if (!match) return <React.Fragment key={idx}>{part}</React.Fragment>
    const refNumber = match[1]
    return (
      <a
        key={idx}
        href={`#ref-${refNumber}`}
        className="text-nx-accent hover:underline underline-offset-2 font-mono text-[0.88em] tabular-nums"
      >
        {part}
      </a>
    )
  })
}

export const EVIDENCE_BASIS_META: Record<
  EvidenceBasis,
  { label: string; shortLabel: string; style: string }
> = {
  "published-research-analysis": {
    label: "Published Research Analysis",
    shortLabel: "Published Research",
    style: "bg-nx-accent-soft/80 text-nx-accent border-nx-accent/20",
  },
  "production-deployment": {
    label: "Real-World Deployment",
    shortLabel: "Field Deployment",
    style: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
  },
  "lab-benchmark": {
    label: "Lab Testing & Benchmark",
    shortLabel: "Lab Testing",
    style: "bg-sky-50 text-sky-900 border-sky-200/80",
  },
  simulation: {
    label: "Simulation Study",
    shortLabel: "Simulation",
    style: "bg-amber-50 text-amber-900 border-amber-200/80",
  },
  hybrid: {
    label: "Lab + Field Evaluation",
    shortLabel: "Lab + Field",
    style: "bg-slate-100 text-slate-800 border-slate-200/90",
  },
  synthesis: {
    label: "Technical Synthesis",
    shortLabel: "Synthesis",
    style: "bg-black/[0.04] text-black/75 border-black/10",
  },
}

export function EvidenceBasisPill({
  basis,
  compact = false,
}: {
  basis?: EvidenceBasis | null
  compact?: boolean
}) {
  if (!basis || !(basis in EVIDENCE_BASIS_META)) return null
  const meta = EVIDENCE_BASIS_META[basis]
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap ${meta.style}`}
    >
      {compact ? meta.shortLabel : meta.label}
    </span>
  )
}

const PLATFORM_LABELS: Record<string, string> = {
  website: "Website",
  linkedin: "LinkedIn",
  x: "X",
  github: "GitHub",
  scholar: "Google Scholar",
  orcid: "ORCID",
}

const REFERENCE_STATUS_LABELS: Record<string, string> = {
  "peer-reviewed": "Peer-Reviewed",
  preprint: "Preprint",
  "industry-report": "Industry Report",
  "technical-standard": "Technical Standard",
  regulatory: "Regulatory",
  "working-paper": "Working Paper",
  whitepaper: "Whitepaper",
  "technical-doc": "Technical Doc",
  press: "Press",
}

export function AuthorProfileCard({
  author,
  variant = "research",
}: {
  author: InsightsAuthor
  variant?: "research" | "business"
}) {
  const portraitUrl = urlForImage(author.portrait, {
    width: 192,
    height: 192,
    quality: 88,
  })

  return (
    <section
      aria-label="About the author"
      className={`pt-8 mt-12 border-t border-black/10 flex flex-col sm:flex-row items-start gap-5 ${
        variant === "business" ? "rounded-2xl bg-nx-alt/65 border border-black/8 p-6 sm:p-7" : ""
      }`}
    >
      {portraitUrl ? (
        <img
          src={portraitUrl}
          alt={author.portrait?.alt || author.name}
          className="w-14 h-14 rounded-full object-cover border border-black/10 shrink-0"
        />
      ) : (
        <div
          className="w-14 h-14 rounded-full bg-nx-alt border border-black/10 flex items-center justify-center text-sm font-medium text-nx-ink/70 shrink-0"
          aria-hidden="true"
        >
          {author.name
            .split(/\s+/)
            .map((part) => part[0])
            .slice(0, 2)
            .join("")}
        </div>
      )}

      <div className="space-y-2 min-w-0">
        <div>
          <h2 className="text-base font-medium text-nx-ink">{author.name}</h2>
          <p className="text-xs text-black/60 mt-0.5">{author.role}</p>
        </div>

        {author.bio && (
          <p className="text-sm text-nx-ink-2 leading-relaxed max-w-[62ch]">
            {author.bio}
          </p>
        )}

        {author.links && author.links.length > 0 && (
          <div className="flex flex-wrap items-center gap-4 pt-1">
            {author.links.map((link, idx) => (
              <a
                key={link._key || idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-nx-accent hover:underline underline-offset-4"
              >
                <span>{link.label || PLATFORM_LABELS[link.platform] || link.platform}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function ReferencesBibliography({
  references,
}: {
  references: InsightsReference[]
}) {
  if (!Array.isArray(references) || references.length === 0) return null

  return (
    <section
      id="references"
      aria-labelledby="references-heading"
      className="scroll-mt-28 mt-14 pt-8 border-t border-black/12 space-y-6"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="references-heading"
          className="text-xl font-normal tracking-tight text-nx-ink"
          style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
        >
          References &amp; Original Sources
        </h2>
        <span className="text-xs font-mono tabular-nums text-black/50">
          {references.length} {references.length === 1 ? "source" : "sources"}
        </span>
      </div>

      <ol className="space-y-4">
        {references.map((ref, idx) => {
          const doiHref = ref.doi
            ? `https://doi.org/${ref.doi.trim()}`
            : null
          const arxivHref =
            ref.arxivUrl ||
            (ref.arxivId ? `https://arxiv.org/abs/${ref.arxivId.trim()}` : null)
          const statusLabel = ref.publicationStatus
            ? REFERENCE_STATUS_LABELS[ref.publicationStatus] || ref.publicationStatus
            : null

          return (
            <li
              key={ref._id}
              id={`ref-${idx + 1}`}
              className="scroll-mt-28 flex items-start gap-3.5 text-sm leading-relaxed pb-4 border-b border-black/6 last:border-b-0 last:pb-0 rounded-lg target:bg-nx-accent-soft/45 target:px-3 target:py-2.5 transition-colors"
            >
              <span className="font-mono text-xs tabular-nums text-black/45 pt-0.5 shrink-0 w-7">
                [{idx + 1}]
              </span>
              <div className="space-y-1 min-w-0">
                <div className="text-nx-ink font-medium leading-snug">
                  {ref.url ? (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-nx-accent hover:underline underline-offset-4 transition-colors"
                    >
                      {ref.title}
                    </a>
                  ) : (
                    <span>{ref.title}</span>
                  )}
                  {statusLabel && (
                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-nx-alt border border-black/8 text-black/65 align-middle">
                      {statusLabel}
                    </span>
                  )}
                </div>
                <div className="text-xs text-black/65 tabular-nums">
                  {[ref.authorsOrOrganization, ref.publishedDate, ref.citationDetails]
                    .filter(Boolean)
                    .join(" · ")}
                </div>
                {ref.notes && (
                  <p className="text-xs text-black/60 leading-relaxed">
                    {ref.notes.split(/(https?:\/\/[^\s·]+)/g).map((part, pIdx) =>
                      /^https?:\/\//.test(part) ? (
                        <a
                          key={pIdx}
                          href={part}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-nx-accent hover:underline underline-offset-4 break-all"
                        >
                          {part}
                        </a>
                      ) : (
                        <React.Fragment key={pIdx}>{part}</React.Fragment>
                      )
                    )}
                  </p>
                )}
                {(ref.url || doiHref || arxivHref || ref.pdfUrl) && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs">
                    {ref.url && (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-nx-accent hover:underline underline-offset-4"
                      >
                        <span>Original source</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    {doiHref && (
                      <a
                        href={doiHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-nx-accent hover:underline underline-offset-4"
                      >
                        <span>DOI: {ref.doi}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    {arxivHref && (
                      <a
                        href={arxivHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-nx-accent hover:underline underline-offset-4"
                      >
                        <span>{ref.arxivId ? `arXiv:${ref.arxivId}` : "arXiv"}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    {ref.pdfUrl && (
                      <a
                        href={ref.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-nx-accent hover:underline underline-offset-4"
                      >
                        <span>Full paper (PDF)</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function RelatedReadingSection({
  title,
  archiveHref,
  archiveLabel,
  articles,
  variant = "business",
}: {
  title: string
  archiveHref: string
  archiveLabel: string
  articles: InsightsArticleSummary[]
  variant?: "research" | "business"
}) {
  if (!Array.isArray(articles) || articles.length === 0) return null

  return (
    <section className="py-16 px-6 md:px-12 lg:px-20 border-t border-black/8 bg-nx-alt">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/8 pb-4">
          <h2
            className="text-2xl font-light tracking-tight text-nx-ink"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            {title}
          </h2>
          <Link
            href={archiveHref}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent hover:underline underline-offset-4"
          >
            <span>{archiveLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article._id} article={article} variant={variant} />
          ))}
        </div>
      </div>
    </section>
  )
}
