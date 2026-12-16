import "server-only"

import { z } from "zod"

/**
 * Strict draft-only contract for future Annalie AI assistant integration.
 *
 * Security guarantees:
 * 1. Never exposes or requires a Sanity write token in the public Next.js frontend.
 * 2. Forces every generated Sanity document ID into the `drafts.*` namespace so
 *    Annalie can NEVER create, overwrite, or auto-publish a live article.
 * 3. Forces `editorialWorkflow.workflowStage` to `"draft"` or `"in-review"` so
 *    explicit Founder Approval + manual Publish remain mandatory.
 * 4. Contains zero social-scheduling hooks or external posting side effects.
 */

const safeHttpsUrl = z
  .string()
  .url()
  .refine((u) => u.startsWith("https://"), "Only https:// URLs are permitted.")

const doiPattern = /^10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+$/

export const annalieReferenceInputSchema = z.object({
  title: z.string().min(3).max(300),
  authorsOrOrganization: z.string().min(2).max(240),
  publishedDate: z
    .string()
    .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, "Use YYYY, YYYY-MM, or YYYY-MM-DD")
    .optional(),
  url: safeHttpsUrl.optional(),
  doi: z.string().regex(doiPattern, "Invalid DOI format").optional(),
  publicationStatus: z
    .enum([
      "peer-reviewed",
      "preprint",
      "industry-report",
      "technical-standard",
      "regulatory",
      "working-paper",
      "whitepaper",
      "technical-doc",
      "press",
    ])
    .default("peer-reviewed"),
  citationDetails: z.string().max(300).optional(),
  notes: z.string().max(600).optional(),
})

export const annalieBodyParagraphSchema = z.object({
  style: z.enum(["normal", "h2", "h3", "h4", "blockquote"]).default("normal"),
  text: z.string().min(1).max(4000),
})

export const annalieDraftInputSchema = z.object({
  title: z.string().min(5).max(160),
  series: z.enum(["research-notes", "business-insights"]),
  slug: z
    .string()
    .min(3)
    .max(96)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase alphanumeric + hyphens"),
  excerpt: z.string().min(20).max(360),
  abstract: z.string().max(900).optional(),
  evidenceBasis: z
    .enum([
      "production-deployment",
      "lab-benchmark",
      "simulation",
      "hybrid",
      "synthesis",
    ])
    .optional(),
  researchHighlights: z.array(z.string().min(5).max(280)).max(5).optional(),
  keyTakeaways: z.array(z.string().min(5).max(280)).max(6).optional(),
  authorId: z.string().min(2).max(120),
  categoryIds: z.array(z.string().min(2).max(120)).max(4).optional(),
  tags: z.array(z.string().min(1).max(48)).max(10).optional(),
  targetPublishDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD")
    .optional(),
  reviewNotes: z.string().max(1000).optional(),
  initialStage: z.enum(["draft", "in-review"]).default("draft"),
  seo: z
    .object({
      metaTitle: z.string().max(70).optional(),
      metaDescription: z.string().max(165).optional(),
    })
    .optional(),
  socialTeaser: z.string().max(320).optional(),
  paragraphs: z.array(annalieBodyParagraphSchema).min(1).max(120),
})

export type AnnalieDraftInput = z.infer<typeof annalieDraftInputSchema>

/**
 * Validates Annalie input and produces a strictly DRAFT-ONLY Sanity article
 * document (`drafts.annalie-*`) that cannot bypass founder review.
 */
export function buildAnnalieDraftDocument(rawInput: unknown) {
  const input = annalieDraftInputSchema.parse(rawInput)
  const safeBaseId = `annalie-${input.series}-${input.slug}`.slice(0, 120)

  return {
    // Hard invariant: ALWAYS prefixed with `drafts.` so live published docs are never touched
    _id: `drafts.${safeBaseId}`,
    _type: "article" as const,
    title: input.title,
    series: input.series,
    slug: { _type: "slug" as const, current: input.slug },
    excerpt: input.excerpt,
    abstract: input.abstract,
    evidenceBasis: input.evidenceBasis,
    researchHighlights: input.researchHighlights,
    keyTakeaways: input.keyTakeaways,
    author: { _type: "reference" as const, _ref: input.authorId },
    categories: input.categoryIds?.map((id, index) => ({
      _type: "reference" as const,
      _ref: id,
      _key: `cat-${index}`,
    })),
    tags: input.tags,
    featured: false,
    publishedAt: input.targetPublishDate
      ? `${input.targetPublishDate}T14:00:00Z`
      : new Date().toISOString(),
    body: input.paragraphs.map((p, idx) => ({
      _type: "block" as const,
      _key: `annalie-blk-${idx}`,
      style: p.style,
      markDefs: [],
      children: [
        {
          _type: "span" as const,
          _key: `annalie-span-${idx}`,
          text: p.text,
          marks: [],
        },
      ],
    })),
    seo: input.seo
      ? {
          metaTitle: input.seo.metaTitle,
          metaDescription: input.seo.metaDescription,
        }
      : undefined,
    editorialWorkflow: {
      // Hard invariant: NEVER "founder-approved" or "distributed"
      workflowStage: input.initialStage,
      origin: "annalie-draft" as const,
      targetPublishDate: input.targetPublishDate,
      reviewNotes:
        input.reviewNotes ||
        "Prepared by Annalie assistant. Requires human technical review and Founder Approval before publishing.",
      distribution: input.socialTeaser
        ? {
            socialTeaser: input.socialTeaser,
            mediumSyndicationPlanned: false,
          }
        : undefined,
    },
  }
}
