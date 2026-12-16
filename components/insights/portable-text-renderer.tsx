import React from "react"
import Link from "next/link"
import { PortableText, type PortableTextComponents } from "@portabletext/react"
import {
  AlertTriangle,
  BookOpen,
  Cpu,
  FlaskConical,
  Lightbulb,
  ExternalLink,
} from "lucide-react"
import { urlForImage } from "@/sanity/lib/image"
import type {
  CodeBlockValue,
  EditorialPortableTextNode,
  EditorialTableBlock,
  EmbeddedMediaBlock,
  FigureDiagramBlock,
  PullQuoteBlock,
  SanityImageObject,
  TechnicalCalloutBlock,
} from "@/sanity/lib/types"
import { CodeBlockCopyButton } from "./code-block-copy"

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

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

/**
 * Converts allowlisted HTTPS media URLs into canonical embeddable URLs.
 * Rejects any non-allowlisted domain or protocol (defense-in-depth).
 */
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
    badge: string
    icon: React.ComponentType<{ className?: string }>
  }
> = {
  note: {
    label: "Research Note",
    container: "bg-nx-alt border-black/10",
    badge: "text-black/65",
    icon: BookOpen,
  },
  insight: {
    label: "Key Takeaway",
    container: "bg-nx-accent-soft/55 border-nx-accent/20",
    badge: "text-nx-accent",
    icon: Lightbulb,
  },
  architecture: {
    label: "System Architecture",
    container: "bg-slate-50 border-slate-200/90",
    badge: "text-slate-700",
    icon: Cpu,
  },
  methodology: {
    label: "Methodology",
    container: "bg-emerald-50/55 border-emerald-200/80",
    badge: "text-emerald-800",
    icon: FlaskConical,
  },
  warning: {
    label: "Caveat & Limitations",
    container: "bg-amber-50/65 border-amber-200/85",
    badge: "text-amber-900",
    icon: AlertTriangle,
  },
}

const portableTextComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => {
      const id = slugifyHeading(extractPlainText(children))
      return (
        <h2
          id={id || undefined}
          className="scroll-mt-28 text-2xl sm:text-[28px] font-light tracking-tight text-nx-ink mt-12 mb-4 leading-[1.2]"
          style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
        >
          {children}
        </h2>
      )
    },
    h3: ({ children }) => {
      const id = slugifyHeading(extractPlainText(children))
      return (
        <h3
          id={id || undefined}
          className="scroll-mt-28 text-xl sm:text-[22px] font-normal tracking-tight text-nx-ink mt-9 mb-3 leading-[1.25]"
          style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
        >
          {children}
        </h3>
      )
    },
    h4: ({ children }) => {
      const id = slugifyHeading(extractPlainText(children))
      return (
        <h4
          id={id || undefined}
          className="scroll-mt-28 text-base sm:text-lg font-medium text-nx-ink mt-7 mb-2.5 leading-snug"
        >
          {children}
        </h4>
      )
    },
    normal: ({ children }) => (
      <p className="text-[15.5px] sm:text-[16.5px] text-nx-ink-2 leading-[1.78] mb-5">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-7 pl-5 border-l-2 border-nx-ink/25 text-base sm:text-[17px] italic text-black/75 leading-relaxed">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-5 pl-5 space-y-2.5 list-disc marker:text-black/35 text-[15.5px] sm:text-[16.5px] text-nx-ink-2 leading-[1.72]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-5 pl-5 space-y-2.5 list-decimal marker:text-black/50 marker:font-mono marker:text-sm text-[15.5px] sm:text-[16.5px] text-nx-ink-2 leading-[1.72]">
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
    underline: ({ children }) => <span className="underline underline-offset-4">{children}</span>,
    "strike-through": ({ children }) => <s className="text-black/50">{children}</s>,
    code: ({ children }) => (
      <code className="px-1.5 py-0.5 rounded-md bg-black/5 border border-black/8 font-mono text-[0.875em] text-nx-ink">
        {children}
      </code>
    ),
    link: ({ value, children }) => {
      const href = typeof value?.href === "string" ? value.href : undefined
      if (!isSafeHref(href) || !href) {
        return <span>{children}</span>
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
            <ExternalLink className="w-3 h-3 inline self-center opacity-70" aria-hidden="true" />
          )}
        </a>
      )
    },
  },
  types: {
    editorialImage: ({ value }: { value: SanityImageObject }) => {
      const imageUrl = urlForImage(value, { width: 1400, quality: 88 })
      if (!imageUrl) return null
      const isWide = value.layout === "wide"
      return (
        <figure className={`my-9 ${isWide ? "lg:-mx-12" : ""}`}>
          <div className="overflow-hidden rounded-2xl border border-black/8 bg-nx-alt">
            <img
              src={imageUrl}
              alt={value.alt || ""}
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </div>
          {(value.caption || value.credit) && (
            <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 text-xs text-black/55 leading-relaxed">
              {value.caption && <span>{value.caption}</span>}
              {value.credit && (
                <span className="font-mono text-[11px] text-black/45">{value.credit}</span>
              )}
            </figcaption>
          )}
        </figure>
      )
    },

    pullQuote: ({ value }: { value: PullQuoteBlock }) => {
      if (!value?.quote) return null
      return (
        <figure className="my-10 rounded-2xl border border-black/8 bg-nx-alt/80 px-6 sm:px-8 py-7 relative">
          <div
            className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-nx-accent"
            aria-hidden="true"
          />
          <blockquote
            className="text-xl sm:text-2xl font-light text-nx-ink leading-[1.4] tracking-tight"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            “{value.quote}”
          </blockquote>
          {(value.attribution || value.roleOrSource) && (
            <figcaption className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-black/60">
              {value.attribution && (
                <span className="font-medium text-nx-ink">{value.attribution}</span>
              )}
              {value.attribution && value.roleOrSource && (
                <span aria-hidden="true" className="text-black/30">
                  ·
                </span>
              )}
              {value.roleOrSource && <span>{value.roleOrSource}</span>}
            </figcaption>
          )}
        </figure>
      )
    },

    technicalCallout: ({ value }: { value: TechnicalCalloutBlock }) => {
      if (!value?.body) return null
      const style = CALLOUT_STYLES[value.variant] || CALLOUT_STYLES.note
      const Icon = style.icon
      return (
        <aside className={`my-8 rounded-2xl border p-5 sm:p-6 ${style.container}`}>
          <div className="flex items-center gap-2 mb-2">
            <Icon className={`w-4 h-4 shrink-0 ${style.badge}`} aria-hidden="true" />
            <span
              className={`text-[11px] font-mono uppercase tracking-widest font-medium ${style.badge}`}
            >
              {style.label}
            </span>
          </div>
          {value.title && (
            <div className="text-sm sm:text-base font-medium text-nx-ink mb-1.5">
              {value.title}
            </div>
          )}
          <p className="text-sm text-nx-ink-2 leading-relaxed whitespace-pre-line">
            {value.body}
          </p>
        </aside>
      )
    },

    editorialTable: ({ value }: { value: EditorialTableBlock }) => {
      const headers = Array.isArray(value?.headers) ? value.headers : []
      const rows = Array.isArray(value?.rows) ? value.rows : []
      if (headers.length === 0 || rows.length === 0) return null

      return (
        <figure className="my-9">
          <div className="rounded-2xl border border-black/10 bg-white overflow-hidden">
            {value.caption && (
              <div className="px-5 py-3 border-b border-black/8 bg-nx-alt/70 text-xs font-medium text-nx-ink">
                {value.caption}
              </div>
            )}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-black/10 bg-nx-alt/40">
                    {headers.map((header, idx) => (
                      <th
                        key={idx}
                        scope="col"
                        className="px-4 py-3 text-[11px] font-mono uppercase tracking-wider text-black/65 font-semibold whitespace-nowrap"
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
                      className={rowIndex % 2 === 1 ? "bg-nx-alt/30" : "bg-white"}
                    >
                      {headers.map((_, colIndex) => (
                        <td
                          key={colIndex}
                          className="px-4 py-3 text-xs sm:text-sm text-nx-ink-2 align-top leading-relaxed"
                        >
                          {row.cells?.[colIndex] ?? "—"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {value.footnote && (
            <figcaption className="mt-2 text-xs text-black/55 leading-relaxed">
              {value.footnote}
            </figcaption>
          )}
        </figure>
      )
    },

    codeBlock: ({ value }: { value: CodeBlockValue }) => {
      if (!value?.code) return null
      return (
        <figure className="my-8">
          <div className="rounded-2xl overflow-hidden border border-black/15 bg-[#141416] text-white/90 shadow-xs">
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
            <figcaption className="mt-2 text-xs text-black/55 leading-relaxed">
              {value.caption}
            </figcaption>
          )}
        </figure>
      )
    },

    figureDiagram: ({ value }: { value: FigureDiagramBlock }) => {
      const imageUrl = urlForImage(value?.image, { width: 1600, quality: 90 })
      if (!imageUrl) return null
      return (
        <figure className="my-10 rounded-2xl border border-black/10 bg-white overflow-hidden">
          <div className="px-5 py-3.5 border-b border-black/8 bg-nx-alt/60 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              {value.label && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest bg-nx-ink text-white">
                  {value.label}
                </span>
              )}
              <span className="text-sm font-medium text-nx-ink">{value.title}</span>
            </div>
            {value.source && (
              <span className="text-[11px] font-mono text-black/50">{value.source}</span>
            )}
          </div>
          <div className="p-4 sm:p-6 bg-white flex justify-center">
            <img
              src={imageUrl}
              alt={value.alt || value.title}
              loading="lazy"
              className="w-full h-auto max-h-[640px] object-contain rounded-lg"
            />
          </div>
          {value.caption && (
            <figcaption className="px-5 py-3 border-t border-black/6 bg-nx-alt/40 text-xs text-black/65 leading-relaxed">
              {value.caption}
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
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-black/10 bg-black">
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
            <figcaption className="mt-2.5 text-xs text-black/55 leading-relaxed">
              {value.caption}
            </figcaption>
          )}
        </figure>
      )
    },
  },
}

export function PortableTextRenderer({
  value,
}: {
  value: EditorialPortableTextNode[]
}) {
  if (!Array.isArray(value) || value.length === 0) {
    return null
  }

  return (
    <div className="nexus-editorial-prose">
      <PortableText value={value} components={portableTextComponents} />
    </div>
  )
}
