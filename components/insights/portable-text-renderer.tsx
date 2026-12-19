import React from "react"
import Link from "next/link"
import { PortableText, type PortableTextComponents } from "@portabletext/react"
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Cpu,
  ExternalLink,
  FlaskConical,
  Lightbulb,
} from "lucide-react"
import { urlForImage } from "@/sanity/lib/image"
import { slugifyHeading } from "@/sanity/lib/toc"
import type {
  CodeBlockValue,
  EditorialPortableTextNode,
  EditorialTableBlock,
  EmbeddedMediaBlock,
  EvidenceSplitBlock,
  FigureDiagramBlock,
  MathFormulaBlock,
  MetricSummaryBlock,
  PullQuoteBlock,
  SanityImageObject,
  TechnicalCalloutBlock,
  WorkflowComparisonBlock,
} from "@/sanity/lib/types"
import { CodeBlockCopyButton } from "./code-block-copy"
import { EvidenceBasisPill, renderTextWithCitations } from "./editorial-primitives"
import { FigureLightbox } from "./figure-lightbox"

function extractPlainText(children: React.ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children)
  }
  if (Array.isArray(children)) {
    return children.map(extractPlainText).join("")
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(children)) {
    return extractPlainText(children.props.children)
  }
  return ""
}

function isSafeHref(href: string | undefined): boolean {
  if (!href) return false
  const trimmed = href.trim()
  if (trimmed.startsWith("#") && /^#[a-zA-Z0-9_-]+$/.test(trimmed)) return true
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true
  try {
    const parsed = new URL(trimmed)
    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:"
    )
  } catch {
    return false
  }
}

function renderFormulaExpression(expression: string): React.ReactNode {
  const parts = expression.split(/(\^[A-Za-z0-9]+)/g)
  return parts.map((part, idx) => {
    if (part.startsWith("^") && part.length > 1) {
      return (
        <sup key={idx} className="text-[0.72em] leading-none">
          {part.slice(1)}
        </sup>
      )
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>
  })
}

function resolveSafeEmbedUrl(
  provider: EmbeddedMediaBlock["provider"],
  rawUrl: string
): string | null {
  try {
    const parsed = new URL(rawUrl)
    if (parsed.protocol !== "https:") return null
    const host = parsed.hostname.toLowerCase()

    if (provider === "youtube") {
      if (host === "youtu.be") {
        const id = parsed.pathname.replace(/^\/+/, "").split("/")[0]
        return id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)
          ? `https://www.youtube-nocookie.com/embed/${id}`
          : null
      }
      if (
        host === "youtube.com" ||
        host === "www.youtube.com" ||
        host === "www.youtube-nocookie.com"
      ) {
        const vParam = parsed.searchParams.get("v")
        const embedMatch = parsed.pathname.match(/^\/embed\/([a-zA-Z0-9_-]{6,20})/)
        const id = vParam || embedMatch?.[1]
        return id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)
          ? `https://www.youtube-nocookie.com/embed/${id}`
          : null
      }
      return null
    }

    if (provider === "vimeo") {
      if (host === "vimeo.com" || host === "player.vimeo.com") {
        const match = parsed.pathname.match(/(\d{5,15})/)
        return match ? `https://player.vimeo.com/video/${match[1]}` : null
      }
      return null
    }

    if (provider === "loom") {
      if (host === "loom.com" || host === "www.loom.com") {
        const match = parsed.pathname.match(/^\/(?:share|embed)\/([a-zA-Z0-9]{16,64})/)
        return match ? `https://www.loom.com/embed/${match[1]}` : null
      }
      return null
    }

    if (provider === "figma") {
      if (host === "figma.com" || host === "www.figma.com") {
        return `https://www.figma.com/embed?embed_host=nexus&url=${encodeURIComponent(rawUrl)}`
      }
      return null
    }

    return null
  } catch {
    return null
  }
}

const CALLOUT_STYLES: Record<
  TechnicalCalloutBlock["variant"],
  {
    label: string
    container: string
    accentText: string
    icon: React.ComponentType<{ className?: string }>
  }
> = {
  note: {
    label: "Research Note",
    container: "bg-nx-alt/80 border-black/10",
    accentText: "text-nx-ink/75",
    icon: BookOpen,
  },
  insight: {
    label: "Key Takeaway",
    container: "bg-nx-accent-soft/50 border-nx-accent/20",
    accentText: "text-nx-accent",
    icon: Lightbulb,
  },
  architecture: {
    label: "System Architecture",
    container: "bg-slate-50/90 border-slate-200",
    accentText: "text-slate-700",
    icon: Cpu,
  },
  methodology: {
    label: "Methodology",
    container: "bg-emerald-50/50 border-emerald-200/80",
    accentText: "text-emerald-800",
    icon: FlaskConical,
  },
  warning: {
    label: "Limitations & Caveats",
    container: "bg-amber-50/60 border-amber-200/85",
    accentText: "text-amber-900",
    icon: AlertTriangle,
  },
}

function buildComponents(
  variant: "research" | "business",
  headingCounts: Map<string, number>,
  figureCounter: { current: number }
): PortableTextComponents {
  const nextHeadingId = (text: string): string => {
    const base = slugifyHeading(text) || "section"
    const count = headingCounts.get(base) ?? 0
    headingCounts.set(base, count + 1)
    return count === 0 ? base : `${base}-${count + 1}`
  }

  const isResearch = variant === "research"

  return {
    block: {
      h2: ({ children }) => {
        const id = nextHeadingId(extractPlainText(children))
        return (
          <h2
            id={id}
            className={
              isResearch
                ? "scroll-mt-28 text-[24px] sm:text-[26px] font-medium tracking-[-0.02em] text-nx-ink mt-12 mb-4 pb-2.5 border-b border-black/10 leading-[1.22]"
                : "scroll-mt-28 text-[26px] sm:text-[32px] font-light tracking-[-0.02em] text-nx-ink mt-14 mb-4 leading-[1.18]"
            }
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            {children}
          </h2>
        )
      },
      h3: ({ children }) => {
        const id = nextHeadingId(extractPlainText(children))
        return (
          <h3
            id={id}
            className={
              isResearch
                ? "scroll-mt-28 text-[19px] sm:text-[20px] font-medium tracking-[-0.01em] text-nx-ink mt-9 mb-3 leading-[1.3]"
                : "scroll-mt-28 text-[20px] sm:text-[22px] font-normal tracking-[-0.015em] text-nx-ink mt-10 mb-3 leading-[1.28]"
            }
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            {children}
          </h3>
        )
      },
      h4: ({ children }) => (
        <h4 className="scroll-mt-28 text-base font-semibold text-nx-ink mt-7 mb-2 leading-snug">
          {children}
        </h4>
      ),
      normal: ({ children }) => (
        <p
          className={
            isResearch
              ? "text-[16px] text-nx-ink-2 leading-[1.78] mb-5"
              : "text-[16.5px] sm:text-[17.5px] text-nx-ink-2 leading-[1.76] mb-5"
          }
        >
          {children}
        </p>
      ),
      blockquote: ({ children }) => (
        <blockquote
          className={
            isResearch
              ? "my-5 py-3.5 px-5 rounded-r-xl border-l-2 border-nx-accent/70 bg-nx-alt/65 text-[15px] sm:text-[15.5px] text-nx-ink-2 leading-relaxed [&>p]:mb-0"
              : "my-7 pl-5 border-l border-black/25 text-[16px] sm:text-[17px] italic text-black/75 leading-relaxed"
          }
        >
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => (
        <ul className="my-5 pl-5 space-y-2.5 list-disc marker:text-black/35 text-[16px] sm:text-[16.5px] text-nx-ink-2 leading-[1.72]">
          {children}
        </ul>
      ),
      number: ({ children }) => (
        <ol className="my-5 pl-5 space-y-2.5 list-decimal marker:text-black/50 marker:font-mono marker:text-sm text-[16px] sm:text-[16.5px] text-nx-ink-2 leading-[1.72]">
          {children}
        </ol>
      ),
    },
    listItem: {
      bullet: ({ children }) => <li className="pl-1">{children}</li>,
      number: ({ children }) => <li className="pl-1">{children}</li>,
    },
    marks: {
      strong: ({ children }) => (
        <strong className="font-semibold text-nx-ink">{children}</strong>
      ),
      em: ({ children }) => <em className="italic">{children}</em>,
      underline: ({ children }) => (
        <span className="underline underline-offset-4">{children}</span>
      ),
      "strike-through": ({ children }) => <s className="text-black/50">{children}</s>,
      code: ({ children }) => (
        <code className="px-1.5 py-0.5 rounded bg-black/[0.045] border border-black/8 font-mono text-[0.87em] text-nx-ink">
          {children}
        </code>
      ),
      sup: ({ children }) => (
        <sup className="text-[0.72em] leading-none">{children}</sup>
      ),
      link: ({ value, children }) => {
        const href = typeof value?.href === "string" ? value.href : undefined
        if (!isSafeHref(href) || !href) {
          return <span>{children}</span>
        }
        if (href.startsWith("#")) {
          return (
            <a
              href={href}
              className="text-nx-accent hover:underline underline-offset-2 font-mono text-[0.88em] tabular-nums"
            >
              {children}
            </a>
          )
        }
        const isExternal = href.startsWith("http://") || href.startsWith("https://")
        const openInNewTab = Boolean(value?.openInNewTab) || isExternal

        if (!isExternal && href.startsWith("/")) {
          return (
            <Link
              href={href}
              className="text-nx-accent underline decoration-nx-accent/35 underline-offset-4 hover:decoration-nx-accent transition-colors"
            >
              {children}
            </Link>
          )
        }

        return (
          <a
            href={href}
            target={openInNewTab ? "_blank" : undefined}
            rel={openInNewTab ? "noopener noreferrer" : undefined}
            className="inline-flex items-baseline gap-0.5 text-nx-accent underline decoration-nx-accent/35 underline-offset-4 hover:decoration-nx-accent transition-colors"
          >
            <span>{children}</span>
            {isExternal && (
              <ExternalLink
                className="w-3 h-3 inline self-center opacity-70"
                aria-hidden="true"
              />
            )}
          </a>
        )
      },
    },
    types: {
      editorialImage: ({ value }: { value: SanityImageObject }) => {
        const imageUrl = urlForImage(value, { width: 1500, quality: 88 })
        if (!imageUrl) return null
        const isWide = value.layout === "wide" && !isResearch
        return (
          <figure className={`my-10 ${isWide ? "lg:-mx-16" : ""}`}>
            <div className="overflow-hidden rounded-2xl border border-black/8 bg-nx-alt">
              <img
                src={imageUrl}
                alt={value.alt || ""}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
            </div>
            {(value.caption || value.credit) && (
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs text-black/60 leading-relaxed">
                {value.caption && <span>{value.caption}</span>}
                {value.credit && (
                  <span className="text-[11px] text-black/45">{value.credit}</span>
                )}
              </figcaption>
            )}
          </figure>
        )
      },

      pullQuote: ({ value }: { value: PullQuoteBlock }) => {
        if (!value?.quote) return null
        if (isResearch) {
          return (
            <figure className="my-10 py-6 px-6 sm:px-7 rounded-xl border border-black/10 bg-nx-alt/65">
              <blockquote
                className="text-lg sm:text-xl font-normal text-nx-ink leading-[1.48] tracking-[-0.01em]"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                “{value.quote}”
              </blockquote>
              {(value.attribution || value.roleOrSource) && (
                <figcaption className="mt-3.5 text-xs text-black/60">
                  {value.attribution && (
                    <span className="font-medium text-nx-ink">{value.attribution}</span>
                  )}
                  {value.attribution && value.roleOrSource && " · "}
                  {value.roleOrSource}
                </figcaption>
              )}
            </figure>
          )
        }

        // Business Insights: expressive magazine pull quote framed by crisp hairline rules
        return (
          <figure className="my-12 py-8 border-y border-black/12 text-center sm:px-6">
            <blockquote
              className="text-2xl sm:text-[28px] font-light text-nx-ink leading-[1.35] tracking-[-0.02em] text-balance"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              “{value.quote}”
            </blockquote>
            {(value.attribution || value.roleOrSource) && (
              <figcaption className="mt-4 text-xs text-black/60">
                {value.attribution && (
                  <span className="font-medium text-nx-ink">{value.attribution}</span>
                )}
                {value.attribution && value.roleOrSource && " — "}
                {value.roleOrSource}
              </figcaption>
            )}
          </figure>
        )
      },

      technicalCallout: ({ value }: { value: TechnicalCalloutBlock }) => {
        if (!value?.body) return null
        const style = CALLOUT_STYLES[value.variant] || CALLOUT_STYLES.note
        const Icon = style.icon
        const duplicateHeading =
          Boolean(value.title) &&
          value.title.trim().toLowerCase() === style.label.toLowerCase()
        return (
          <aside className={`my-8 rounded-xl border p-5 sm:p-6 ${style.container}`}>
            <div className="flex items-center gap-2 mb-2">
              <Icon className={`w-4 h-4 shrink-0 ${style.accentText}`} aria-hidden="true" />
              <span
                className={
                  duplicateHeading
                    ? `text-sm font-semibold ${style.accentText}`
                    : `text-xs font-medium ${style.accentText}`
                }
              >
                {duplicateHeading ? value.title : style.label}
              </span>
            </div>
            {value.title && !duplicateHeading && (
              <div className="text-sm sm:text-[15px] font-semibold text-nx-ink mb-1.5">
                {value.title}
              </div>
            )}
            <p className="text-sm text-nx-ink-2 leading-relaxed whitespace-pre-line">
              {renderTextWithCitations(value.body)}
            </p>
          </aside>
        )
      },

      evidenceSplit: ({ value }: { value: EvidenceSplitBlock }) => {
        if (!value?.evidence || !value?.interpretation) return null
        const evidenceLabel = value.evidenceHeading || "Observed Evidence"
        const interpretationLabel = value.interpretationHeading || "Engineering Interpretation"
        const evidenceId = nextHeadingId(evidenceLabel)
        const interpretationId = nextHeadingId(interpretationLabel)
        const evidenceParagraphs = value.evidence.split(/\n{2,}/).filter(Boolean)
        const interpretationParagraphs = value.interpretation.split(/\n{2,}/).filter(Boolean)

        return (
          <section className="my-10 rounded-xl border border-black/10 bg-white overflow-hidden">
            {(value.title || value.basis) && (
              <div className="px-5 py-3.5 border-b border-black/8 bg-nx-alt/65 flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-medium text-nx-ink">
                  {value.title || "Evidence vs. Interpretation"}
                </div>
                <EvidenceBasisPill basis={value.basis} />
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/10">
              <div className="p-5 sm:p-6 space-y-3 bg-white">
                <h3
                  id={evidenceId}
                  className="scroll-mt-28 text-xs font-semibold uppercase tracking-[0.04em] text-nx-ink"
                >
                  {evidenceLabel}
                </h3>
                <div className="space-y-3">
                  {evidenceParagraphs.map((para, idx) => (
                    <p key={idx} className="text-sm text-nx-ink-2 leading-[1.72]">
                      {renderTextWithCitations(para)}
                    </p>
                  ))}
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-3 bg-nx-alt/40">
                <h3
                  id={interpretationId}
                  className="scroll-mt-28 text-xs font-semibold uppercase tracking-[0.04em] text-nx-accent"
                >
                  {interpretationLabel}
                </h3>
                <div className="space-y-3">
                  {interpretationParagraphs.map((para, idx) => (
                    <p key={idx} className="text-sm text-nx-ink-2 leading-[1.72]">
                      {renderTextWithCitations(para)}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )
      },

      mathFormula: ({ value }: { value: MathFormulaBlock }) => {
        if (!value?.expression) return null
        return (
          <figure className="my-7 rounded-xl border border-black/10 bg-nx-alt/60 px-5 sm:px-6 py-4 sm:py-5">
            {value.label && (
              <div className="text-[11px] font-medium uppercase tracking-[0.05em] text-black/55 mb-2">
                {value.label}
              </div>
            )}
            <div
              className="text-base sm:text-[18px] font-semibold tracking-[-0.01em] text-nx-ink font-mono tabular-nums overflow-x-auto"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              {renderFormulaExpression(value.expression)}
            </div>
            {value.note && (
              <figcaption className="mt-2 text-xs text-black/60 leading-relaxed">
                {value.note}
              </figcaption>
            )}
          </figure>
        )
      },

      workflowComparison: ({ value }: { value: WorkflowComparisonBlock }) => {
        const beforeSteps = Array.isArray(value?.beforeSteps) ? value.beforeSteps : []
        const afterSteps = Array.isArray(value?.afterSteps) ? value.afterSteps : []
        if (beforeSteps.length === 0 || afterSteps.length === 0) return null

        return (
          <figure className="my-11 rounded-2xl border border-black/10 bg-white overflow-hidden">
            <div className="px-5 sm:px-6 py-4 border-b border-black/8 bg-nx-alt/55">
              <div className="text-sm sm:text-base font-medium text-nx-ink">
                {value.title}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/8">
              {/* Before */}
              <div className="p-5 sm:p-6 bg-nx-alt/35 space-y-4">
                <div className="text-xs font-semibold text-black/65">
                  {value.beforeLabel || "Before: Manual Process"}
                </div>
                <ol className="space-y-3">
                  {beforeSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-black/70 leading-relaxed">
                      <span className="w-6 h-6 rounded-full bg-white border border-black/12 text-[11px] font-mono tabular-nums text-black/55 flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* After */}
              <div className="p-5 sm:p-6 bg-white space-y-4">
                <div className="text-xs font-semibold text-nx-accent inline-flex items-center gap-1.5">
                  <span>{value.afterLabel || "After: Structured Workflow"}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <ol className="space-y-3">
                  {afterSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-nx-ink leading-relaxed">
                      <span className="w-6 h-6 rounded-full bg-nx-accent-soft text-[11px] font-mono tabular-nums text-nx-accent font-medium flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            {value.outcomeNote && (
              <figcaption className="px-5 sm:px-6 py-3.5 border-t border-black/8 bg-nx-alt/40 text-xs text-black/65 leading-relaxed">
                {value.outcomeNote}
              </figcaption>
            )}
          </figure>
        )
      },

      metricSummary: ({ value }: { value: MetricSummaryBlock }) => {
        const items = Array.isArray(value?.items) ? value.items : []
        if (items.length === 0) return null
        const gridCols =
          items.length === 2
            ? "grid-cols-1 sm:grid-cols-2"
            : items.length === 4
              ? "grid-cols-2 sm:grid-cols-4"
              : "grid-cols-1 sm:grid-cols-3"

        return (
          <figure className="my-10 rounded-2xl border border-black/10 bg-white overflow-hidden">
            {value.caption && (
              <div className="px-5 py-3 border-b border-black/8 bg-nx-alt/55 text-xs font-medium text-nx-ink">
                {value.caption}
              </div>
            )}
            <div
              className={`grid ${gridCols} divide-y sm:divide-y-0 sm:divide-x divide-black/8`}
            >
              {items.map((item, idx) => (
                <div key={item._key || idx} className="p-5 space-y-1">
                  <div className="text-xs text-black/60">{item.label}</div>
                  <div
                    className="text-2xl sm:text-[26px] font-light tracking-tight text-nx-ink tabular-nums"
                    style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                  >
                    {item.value}
                  </div>
                  {item.context && (
                    <div className="text-xs text-black/55 leading-snug">{item.context}</div>
                  )}
                </div>
              ))}
            </div>
            {value.methodologyNote && (
              <figcaption className="px-5 py-3 border-t border-black/8 bg-nx-alt/35 text-xs text-black/60 leading-relaxed">
                {value.methodologyNote}
              </figcaption>
            )}
          </figure>
        )
      },

      editorialTable: ({ value }: { value: EditorialTableBlock }) => {
        const headers = Array.isArray(value?.headers) ? value.headers : []
        const rows = Array.isArray(value?.rows) ? value.rows : []
        if (headers.length === 0 || rows.length === 0) return null
        const alignments = Array.isArray(value?.columnAlignments)
          ? value.columnAlignments
          : []
        const getAlignClass = (idx: number) => {
          const align = alignments[idx]
          if (align === "right") return "text-right"
          if (align === "center") return "text-center"
          return "text-left"
        }

        return (
          <figure className="my-9 min-w-0">
            <div className="rounded-xl border border-black/10 bg-white overflow-hidden">
              {value.caption && (
                <div className="px-4 sm:px-5 py-3 border-b border-black/8 bg-nx-alt/65 text-xs font-medium text-nx-ink">
                  {renderTextWithCitations(value.caption)}
                </div>
              )}
              <div className="w-full overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-black/10 bg-nx-alt/35">
                      {headers.map((header, idx) => (
                        <th
                          key={idx}
                          scope="col"
                          className={`px-4 py-3 text-xs font-semibold text-nx-ink/80 whitespace-nowrap ${getAlignClass(idx)}`}
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/6">
                    {rows.map((row, rowIndex) => (
                      <tr
                        key={row._key || rowIndex}
                        className={rowIndex % 2 === 1 ? "bg-nx-alt/25" : "bg-white"}
                      >
                        {headers.map((_, colIndex) => (
                          <td
                            key={colIndex}
                            className={`px-4 py-3 text-xs sm:text-sm text-nx-ink-2 align-top leading-relaxed ${getAlignClass(colIndex)}`}
                          >
                            {renderTextWithCitations(row.cells?.[colIndex] ?? "—")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {value.footnote && (
              <figcaption className="mt-2.5 text-xs text-black/60 leading-relaxed">
                {renderTextWithCitations(value.footnote)}
              </figcaption>
            )}
          </figure>
        )
      },

      codeBlock: ({ value }: { value: CodeBlockValue }) => {
        if (!value?.code) return null
        return (
          <figure className="my-8">
            <div className="rounded-xl overflow-hidden border border-black/15 bg-[#141416] text-white/90">
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10 bg-white/[0.03]">
                <div className="flex items-center gap-2 min-w-0">
                  {value.filename && (
                    <span className="text-xs font-mono text-white/85 truncate">
                      {value.filename}
                    </span>
                  )}
                  {value.language && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-white/8 text-white/60">
                      {value.language}
                    </span>
                  )}
                </div>
                <CodeBlockCopyButton code={value.code} />
              </div>
              <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono text-white/90">
                <code>{value.code}</code>
              </pre>
            </div>
            {value.caption && (
              <figcaption className="mt-2 text-xs text-black/60 leading-relaxed">
                {value.caption}
              </figcaption>
            )}
          </figure>
        )
      },

      figureDiagram: ({ value }: { value: FigureDiagramBlock }) => {
        const imageUrl = urlForImage(value?.image, { width: 1600, quality: 90 })
        if (!imageUrl) return null
        figureCounter.current += 1
        const autoLabel = value.label?.trim() || `Figure ${figureCounter.current}`
        const figureTitle = [autoLabel, value.title].filter(Boolean).join(" — ")

        return (
          <figure className="my-10 rounded-xl border border-black/10 bg-white overflow-hidden">
            <div className="px-5 py-3.5 border-b border-black/8 bg-nx-alt/60 flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold tabular-nums text-nx-ink">
                  {autoLabel}
                </span>
                <span className="text-sm font-medium text-nx-ink">{value.title}</span>
              </div>
              {value.source && (
                <span className="text-xs text-black/55">{value.source}</span>
              )}
            </div>
            <div className="p-3 sm:p-5 bg-white flex justify-center">
              <FigureLightbox
                src={imageUrl}
                alt={value.alt || value.title}
                caption={value.caption}
                title={figureTitle}
              >
                <img
                  src={imageUrl}
                  alt={value.alt || value.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain rounded-lg"
                />
              </FigureLightbox>
            </div>
            {value.caption && (
              <figcaption className="px-5 py-3.5 border-t border-black/8 bg-nx-alt/35 text-xs text-black/65 leading-relaxed">
                {renderTextWithCitations(value.caption)}
              </figcaption>
            )}
          </figure>
        )
      },

      embeddedMedia: ({ value }: { value: EmbeddedMediaBlock }) => {
        const safeSrc = value?.url ? resolveSafeEmbedUrl(value.provider, value.url) : null
        if (!safeSrc) return null

        return (
          <figure className="my-9">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-black/10 bg-black">
              <iframe
                src={safeSrc}
                title={value.title || "Embedded media"}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
            {value.caption && (
              <figcaption className="mt-2.5 text-xs text-black/60 leading-relaxed">
                {value.caption}
              </figcaption>
            )}
          </figure>
        )
      },
    },
  }
}

export function PortableTextRenderer({
  value,
  variant = "research",
}: {
  value: EditorialPortableTextNode[]
  variant?: "research" | "business"
}) {
  if (!Array.isArray(value) || value.length === 0) {
    return null
  }

  const headingCounts = new Map<string, number>()
  const figureCounter = { current: 0 }
  const components = buildComponents(variant, headingCounts, figureCounter)

  return (
    <div className="nexus-editorial-prose">
      <PortableText value={value} components={components} />
    </div>
  )
}
