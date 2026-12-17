import React from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, FlaskConical, RefreshCw } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackToTop } from "@/components/shared-ui"
import { getArticlePath } from "@/sanity/env"
import { urlForImage, urlForOgImage } from "@/sanity/lib/image"
import { extractTocHeadings } from "@/sanity/lib/toc"
import type { InsightsArticleDetail } from "@/sanity/lib/types"
import { DraftModeBanner } from "./draft-mode-banner"
import {
  AuthorProfileCard,
  EvidenceBasisPill,
  formatEditorialDate,
  ReferencesBibliography,
  RelatedReadingSection,
  renderTextWithCitations,
} from "./editorial-primitives"
import { FigureLightbox } from "./figure-lightbox"
import { PortableTextRenderer } from "./portable-text-renderer"
import { ResearchToc } from "./research-toc"
import { ShareActions } from "./share-actions"

function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

export function ResearchArticleView({
  article,
  isDraftMode = false,
}: {
  article: InsightsArticleDetail
  isDraftMode?: boolean
}) {
  const coverUrl = urlForImage(article.coverImage, { width: 1500, quality: 90 })
  const ogImageUrl = urlForOgImage(article.seo?.ogImage || article.coverImage)
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.nexus-research.tech"
  const canonicalUrl =
    article.seo?.canonicalUrl && article.seo.canonicalUrl.startsWith("https://")
      ? article.seo.canonicalUrl
      : `${siteUrl}${getArticlePath(article.series, article.slug)}`
  const bodyHeadings = extractTocHeadings(article.body)
  const tocHeadings = [
    ...(article.abstract ? [{ id: "abstract", text: "Abstract", level: 2 as const }] : []),
    ...(article.researchHighlights && article.researchHighlights.length > 0
      ? [{ id: "research-highlights", text: "Research Highlights", level: 2 as const }]
      : []),
    ...bodyHeadings,
  ]
  const hasReferences = Boolean(article.references && article.references.length > 0)
  const hasToc = tocHeadings.length + (hasReferences ? 1 : 0) >= 2
  const abstractParagraphs = article.abstract
    ? article.abstract.split(/\n{2,}/).filter(Boolean)
    : []

  const jsonLd = !isDraftMode
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": ["Article", "ScholarlyArticle"],
            headline: article.title,
            description:
              article.seo?.metaDescription || article.abstract || article.excerpt,
            inLanguage: article.language || "en-CA",
            articleSection: "Nexus Research Notes",
            datePublished: article.publishedAt,
            dateModified: article.updatedAt || article.publishedAt,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": canonicalUrl,
            },
            url: canonicalUrl,
            image: ogImageUrl ? [ogImageUrl] : coverUrl ? [coverUrl] : undefined,
            keywords: article.tags?.join(", "),
            author: article.author
              ? {
                  "@type": "Person",
                  name: article.author.name,
                  jobTitle: article.author.role,
                }
              : { "@type": "Organization", name: "Nexus Research" },
            publisher: {
              "@type": "Organization",
              name: "Nexus Research",
              url: siteUrl,
              logo: {
                "@type": "ImageObject",
                url: `${siteUrl}/nexus-logo.png`,
              },
            },
            citation: article.references?.map((ref) => ({
              "@type": "CreativeWork",
              name: ref.title,
              author: ref.authorsOrOrganization,
              datePublished: ref.publishedDate,
              url: ref.url || (ref.doi ? `https://doi.org/${ref.doi}` : undefined),
              identifier: ref.doi ? `https://doi.org/${ref.doi}` : undefined,
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Insights",
                item: `${siteUrl}/insights`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Nexus Research Notes",
                item: `${siteUrl}/insights/research-notes`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: article.title,
                item: canonicalUrl,
              },
            ],
          },
        ],
      }
    : null

  return (
    <div className="bg-white text-nx-ink min-h-screen font-sans antialiased selection:bg-nx-accent/15 selection:text-nx-ink">
      <MobileNav />
      {isDraftMode && <DraftModeBanner />}

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
        />
      )}

      <article>
        {/* ── TECHNICAL JOURNAL HEADER ─────────────────────────────────────── */}
        <header className="pt-36 pb-10 px-6 md:px-12 lg:px-20 border-b border-black/10 bg-white">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Archive Breadcrumb & Series Identity */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-black/60"
              >
                <Link
                  href="/insights/research-notes"
                  className="inline-flex items-center gap-1.5 font-medium text-nx-ink hover:text-nx-accent transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Nexus Research Notes</span>
                </Link>
                <span aria-hidden="true" className="text-black/30">
                  /
                </span>
                <Link
                  href="/insights"
                  className="hover:text-nx-ink transition-colors"
                >
                  All Insights
                </Link>
              </nav>

              <div className="flex flex-wrap items-center gap-2">
                {article.articleId && (
                  <span className="font-mono text-[11px] font-semibold tabular-nums tracking-tight px-2 py-0.5 rounded bg-nx-alt border border-black/10 text-nx-ink">
                    {article.articleId}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-black/65">
                  <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Research Note</span>
                </span>
                <EvidenceBasisPill basis={article.evidenceBasis} />
              </div>
            </div>

            {/* Categories */}
            {article.categories && article.categories.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {article.categories.map((cat) => (
                  <Link
                    key={cat._id}
                    href={`/insights/research-notes?category=${encodeURIComponent(cat.slug)}`}
                    className="px-2.5 py-0.5 rounded bg-nx-alt border border-black/8 text-xs font-medium text-nx-ink/75 hover:border-black/25 transition-colors"
                  >
                    {cat.title}
                  </Link>
                ))}
              </div>
            )}

            {/* Display Title & Standfirst */}
            <div className="max-w-4xl space-y-4">
              <h1
                className="text-3xl sm:text-4xl md:text-[42px] font-medium tracking-[-0.025em] text-nx-ink leading-[1.14] text-balance"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                {article.title}
              </h1>
              <p className="text-base sm:text-lg text-nx-ink-2 leading-relaxed max-w-[66ch]">
                {article.subtitle || article.excerpt}
              </p>
            </div>

            {/* Structured Publication Metadata Bar */}
            <div className="pt-6 border-t border-black/10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-4 text-xs">
                <div>
                  <dt className="text-black/50 mb-0.5">Author</dt>
                  <dd className="font-medium text-nx-ink">
                    {article.author?.name || "Nexus Research"}
                  </dd>
                  {article.author?.role && (
                    <dd className="text-black/55 mt-0.5">{article.author.role}</dd>
                  )}
                </div>

                <div>
                  <dt className="text-black/50 mb-0.5">Published</dt>
                  <dd className="font-mono tabular-nums text-nx-ink inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-black/45" aria-hidden="true" />
                    <time dateTime={article.publishedAt}>
                      {formatEditorialDate(article.publishedAt)}
                    </time>
                  </dd>
                  {article.updatedAt && (
                    <dd className="font-mono tabular-nums text-black/55 mt-0.5 inline-flex items-center gap-1">
                      <RefreshCw className="w-3 h-3" aria-hidden="true" />
                      <span>Rev. {formatEditorialDate(article.updatedAt)}</span>
                    </dd>
                  )}
                </div>

                <div>
                  <dt className="text-black/50 mb-0.5">Reading Time</dt>
                  <dd className="font-mono tabular-nums text-nx-ink inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-black/45" aria-hidden="true" />
                    <span>{article.readingTimeMinutes} min</span>
                  </dd>
                </div>

                {(article.evidenceBasis || article.evaluationScopeNote) && (
                  <div>
                    <dt className="text-black/50 mb-0.5">Evaluation Scope</dt>
                    {article.evidenceBasis && (
                      <dd className="mt-0.5">
                        <EvidenceBasisPill basis={article.evidenceBasis} compact />
                      </dd>
                    )}
                    {article.evaluationScopeNote && (
                      <dd className="text-[11px] text-black/55 mt-1 leading-snug max-w-[26ch]">
                        {article.evaluationScopeNote}
                      </dd>
                    )}
                  </div>
                )}
              </dl>

              <ShareActions title={article.title} url={canonicalUrl} compact />
            </div>
          </div>
        </header>

        {/* ── MAIN READING WORKSPACE (STICKY TOC + TECHNICAL BODY) ─────────── */}
        <div className="px-6 md:px-12 lg:px-20 py-12 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Desktop Sticky Table of Contents Rail */}
            {hasToc && (
              <aside className="lg:col-span-3 min-w-0">
                <ResearchToc headings={tocHeadings} hasReferences={hasReferences} />
              </aside>
            )}

            {/* Primary Reading Column */}
            <div className={hasToc ? "lg:col-span-9 min-w-0" : "lg:col-span-10 lg:col-start-2 min-w-0"}>
              <div className="max-w-[68ch] min-w-0">
                {/* Optional Abstract & Research Highlights */}
                {(article.abstract ||
                  (article.researchHighlights && article.researchHighlights.length > 0)) && (
                  <section
                    aria-label="Research summary"
                    className="mb-10 rounded-xl border border-black/10 bg-nx-alt/65 p-6 sm:p-7 space-y-5"
                  >
                    {abstractParagraphs.length > 0 && (
                      <div className="space-y-2.5">
                        <h2
                          id="abstract"
                          className="scroll-mt-28 text-sm font-semibold text-nx-ink"
                        >
                          Abstract
                        </h2>
                        <div className="space-y-3">
                          {abstractParagraphs.map((para, idx) => (
                            <p
                              key={idx}
                              className="text-sm sm:text-[15px] text-nx-ink-2 leading-[1.72]"
                            >
                              {renderTextWithCitations(para)}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {article.researchHighlights && article.researchHighlights.length > 0 && (
                      <div
                        className={
                          abstractParagraphs.length > 0
                            ? "pt-5 border-t border-black/10 space-y-2.5"
                            : "space-y-2.5"
                        }
                      >
                        <h2
                          id="research-highlights"
                          className="scroll-mt-28 text-sm font-semibold text-nx-ink"
                        >
                          Research Highlights
                        </h2>
                        <ul className="space-y-2">
                          {article.researchHighlights.map((highlight, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm text-nx-ink-2 leading-relaxed"
                            >
                              <span
                                className="font-mono text-xs tabular-nums text-nx-accent font-medium pt-0.5 shrink-0"
                                aria-hidden="true"
                              >
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span>{renderTextWithCitations(highlight)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </section>
                )}

                {/* Optional Lead Technical Visual / Cover Figure */}
                {coverUrl && (
                  <figure className="mb-10 rounded-xl border border-black/10 bg-nx-alt/35 overflow-hidden">
                    <FigureLightbox
                      src={coverUrl}
                      alt={article.coverImage?.alt || article.title}
                      caption={article.coverImage?.caption}
                      title={article.title}
                    >
                      <img
                        src={coverUrl}
                        alt={article.coverImage?.alt || article.title}
                        className="w-full h-auto block"
                      />
                    </FigureLightbox>
                    {(article.coverImage?.caption || article.coverImage?.credit) && (
                      <figcaption className="px-5 py-3 border-t border-black/8 bg-white flex flex-wrap items-baseline justify-between gap-2 text-xs text-black/60">
                        {article.coverImage?.caption && (
                          <span>{article.coverImage.caption}</span>
                        )}
                        {article.coverImage?.credit && (
                          <span className="text-[11px] text-black/45">
                            {article.coverImage.credit}
                          </span>
                        )}
                      </figcaption>
                    )}
                  </figure>
                )}

                {/* Portable Text Technical Body */}
                <PortableTextRenderer value={article.body} variant="research" />

                {/* Tags */}
                {article.tags && article.tags.length > 0 && (
                  <div className="mt-10 pt-6 border-t border-black/8 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-black/50 mr-1">Keywords:</span>
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded bg-nx-alt border border-black/8 text-xs font-mono text-black/65"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Structured References & Citations */}
                {article.references && article.references.length > 0 && (
                  <ReferencesBibliography references={article.references} />
                )}

                {/* Optional Author Bio (omitted by default on Research Notes; byline remains in header) */}
                {article.showAuthorBio && article.author && (
                  <AuthorProfileCard author={article.author} variant="research" />
                )}

                {/* Bottom Share & Return-to-Archive Bar */}
                <div className="mt-10 pt-6 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <Link
                    href="/insights/research-notes"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-ink hover:text-nx-accent transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Back to Nexus Research Notes</span>
                  </Link>
                  <ShareActions title={article.title} url={canonicalUrl} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* ── RELATED RESEARCH NOTES ─────────────────────────────────────────── */}
      {article.relatedArticles && article.relatedArticles.length > 0 && (
        <RelatedReadingSection
          title="Related Research Notes"
          archiveHref="/insights/research-notes"
          archiveLabel="All Research Notes"
          articles={article.relatedArticles}
          variant="research"
        />
      )}

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
