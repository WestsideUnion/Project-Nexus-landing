import React from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, TrendingUp } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackToTop } from "@/components/shared-ui"
import { getArticlePath } from "@/sanity/env"
import { urlForImage, urlForOgImage } from "@/sanity/lib/image"
import type { InsightsArticleDetail } from "@/sanity/lib/types"
import { DraftModeBanner } from "./draft-mode-banner"
import {
  AuthorProfileCard,
  formatEditorialDate,
  ReferencesBibliography,
  RelatedReadingSection,
} from "./editorial-primitives"
import { FigureLightbox } from "./figure-lightbox"
import { PortableTextRenderer } from "./portable-text-renderer"
import { ShareActions } from "./share-actions"

function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

export function BusinessArticleView({
  article,
  isDraftMode = false,
}: {
  article: InsightsArticleDetail
  isDraftMode?: boolean
}) {
  const coverUrl = urlForImage(article.coverImage, { width: 1800, quality: 90 })
  const ogImageUrl = urlForOgImage(article.seo?.ogImage || article.coverImage)
  const authorPortraitUrl = urlForImage(article.author?.portrait, {
    width: 112,
    height: 112,
    quality: 88,
  })
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.nexus-research.tech"
  const canonicalUrl =
    article.seo?.canonicalUrl && article.seo.canonicalUrl.startsWith("https://")
      ? article.seo.canonicalUrl
      : `${siteUrl}${getArticlePath(article.series, article.slug)}`

  const jsonLd = !isDraftMode
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": ["Article", "BlogPosting"],
            headline: article.title,
            description: article.seo?.metaDescription || article.excerpt,
            inLanguage: article.language || "en-CA",
            articleSection: "Nexus Business Insights",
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
                name: "Nexus Business Insights",
                item: `${siteUrl}/insights/business-insights`,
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

  const solutionHref =
    article.contextualSolution?.href &&
    article.contextualSolution.href.startsWith("/") &&
    !article.contextualSolution.href.startsWith("//")
      ? article.contextualSolution.href
      : "/how-it-works"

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
        {/* ── MAGAZINE HERO HEADER ─────────────────────────────────────────── */}
        <header className="pt-36 pb-10 px-6 md:px-12 lg:px-20 bg-white">
          <div className="max-w-4xl mx-auto space-y-7">
            {/* Top Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs pb-4 border-b border-black/8">
              <Link
                href="/insights/business-insights"
                className="inline-flex items-center gap-1.5 font-medium text-nx-ink hover:text-nx-accent transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Nexus Business Insights</span>
              </Link>

              <div className="flex flex-wrap items-center gap-2">
                {article.articleId && (
                  <span className="font-mono text-[11px] font-semibold tabular-nums tracking-tight px-2 py-0.5 rounded bg-nx-alt border border-black/10 text-nx-ink">
                    {article.articleId}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-accent">
                  <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Business Insights</span>
                </span>
                {article.categories?.map((cat) => (
                  <Link
                    key={cat._id}
                    href={`/insights/business-insights?category=${encodeURIComponent(cat.slug)}`}
                    className="px-2.5 py-0.5 rounded-full bg-nx-alt text-xs text-black/70 hover:text-nx-ink transition-colors"
                  >
                    {cat.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Expressive Headline & Standfirst */}
            <div className="space-y-5 max-w-3xl mx-auto sm:text-center">
              <h1
                className="text-3xl sm:text-5xl md:text-[52px] font-light tracking-[-0.03em] text-nx-ink leading-[1.09] text-balance"
                style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              >
                {article.title}
              </h1>
              <p className="text-base sm:text-xl text-nx-ink-2 font-light leading-relaxed max-w-[58ch] sm:mx-auto">
                {article.subtitle || article.excerpt}
              </p>
            </div>

            {/* Author Byline & Reading Meta */}
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-black/8">
              <div className="flex items-center gap-3">
                {authorPortraitUrl && (
                  <img
                    src={authorPortraitUrl}
                    alt={article.author?.portrait?.alt || article.author?.name || ""}
                    className="w-10 h-10 rounded-full object-cover border border-black/10 shrink-0"
                  />
                )}
                <div className="text-left">
                  <div className="text-sm font-medium text-nx-ink">
                    {article.author?.name || "Nexus Editorial"}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-black/55 tabular-nums">
                    {article.author?.role && (
                      <>
                        <span>{article.author.role}</span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <time dateTime={article.publishedAt}>
                      {formatEditorialDate(article.publishedAt)}
                    </time>
                    {article.updatedAt && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Updated {formatEditorialDate(article.updatedAt)}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{article.readingTimeMinutes} min read</span>
                    </span>
                  </div>
                </div>
              </div>

              <ShareActions title={article.title} url={canonicalUrl} compact />
            </div>
          </div>
        </header>

        {/* ── LARGE EDITORIAL PHOTOGRAPHY ──────────────────────────────────── */}
        {coverUrl && (
          <div className="px-4 sm:px-8 md:px-12 lg:px-20 pb-12 bg-white">
            <figure className="max-w-5xl mx-auto">
              <div className="overflow-hidden rounded-3xl border border-black/8 bg-nx-alt aspect-[16/9]">
                <FigureLightbox
                  src={coverUrl}
                  alt={article.coverImage?.alt || article.title}
                  caption={article.coverImage?.caption}
                  title={article.title}
                >
                  <img
                    src={coverUrl}
                    alt={article.coverImage?.alt || article.title}
                    className="w-full h-full object-cover"
                  />
                </FigureLightbox>
              </div>
              {(article.coverImage?.caption || article.coverImage?.credit) && (
                <figcaption className="mt-3 px-1 flex flex-wrap items-baseline justify-between gap-2 text-xs text-black/55">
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
          </div>
        )}

        {/* ── MAGAZINE BODY ────────────────────────────────────────────────── */}
        <div className="px-6 md:px-12 lg:px-20 pb-16 bg-white">
          <div className="max-w-[68ch] mx-auto">
            <PortableTextRenderer value={article.body} variant="business" />

            {/* Actionable Key Takeaways */}
            {article.keyTakeaways && article.keyTakeaways.length > 0 && (
              <section
                aria-labelledby="key-takeaways-heading"
                className="my-12 rounded-2xl border border-black/10 bg-nx-alt/70 p-6 sm:p-8 space-y-4"
              >
                <h2
                  id="key-takeaways-heading"
                  className="text-xl font-normal tracking-tight text-nx-ink"
                  style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                >
                  Key Takeaways for Operators
                </h2>
                <ul className="space-y-3">
                  {article.keyTakeaways.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-nx-ink-2 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-nx-accent shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-black/8 flex flex-wrap items-center gap-2">
                <span className="text-xs text-black/50 mr-1">Topics:</span>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-nx-alt text-xs text-black/65"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Optional Sources / References */}
            {article.references && article.references.length > 0 && (
              <ReferencesBibliography references={article.references} />
            )}

            {/* Optional Author Profile (omitted by default; byline remains in header) */}
            {article.showAuthorBio && article.author && (
              <AuthorProfileCard author={article.author} variant="business" />
            )}

            {/* Subtle Contextual Nexus Solution Callout */}
            <aside
              aria-label="Related Nexus capability"
              className="mt-12 rounded-2xl border border-black/10 bg-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div className="space-y-1.5 max-w-lg">
                <h2
                  className="text-lg font-medium tracking-tight text-nx-ink"
                  style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                >
                  {article.contextualSolution?.title ||
                    "Explore how Nexus supports managed business workflows"}
                </h2>
                <p className="text-sm text-black/65 leading-relaxed">
                  {article.contextualSolution?.description ||
                    "See how Westside Union configures practical workflows, human approval rules, and connected tools around existing operations."}
                </p>
              </div>
              <Link
                href={solutionHref}
                className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2.5 rounded-xl border border-nx-accent/30 bg-nx-accent-soft/60 text-xs font-medium text-nx-accent hover:bg-nx-accent hover:text-white transition-colors"
              >
                <span>{article.contextualSolution?.ctaLabel || "See How It Works"}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </aside>

            {/* Bottom Share & Return-to-Archive Bar */}
            <div className="mt-10 pt-6 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Link
                href="/insights/business-insights"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-nx-ink hover:text-nx-accent transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Nexus Business Insights</span>
              </Link>
              <ShareActions title={article.title} url={canonicalUrl} />
            </div>
          </div>
        </div>
      </article>

      {/* ── RELATED BUSINESS INSIGHTS ──────────────────────────────────────── */}
      {article.relatedArticles && article.relatedArticles.length > 0 && (
        <RelatedReadingSection
          title="Related Business Insights"
          archiveHref="/insights/business-insights"
          archiveLabel="All Business Insights"
          articles={article.relatedArticles}
          variant="business"
        />
      )}

      <SiteFooter />
      <BackToTop />
    </div>
  )
}
