import { defineField, defineType, type SlugValidationContext } from "sanity"
import { apiVersion, INSIGHTS_SERIES } from "../env"

/**
 * Enforces unique slugs within each publication series
 * (`research-notes` and `business-insights` independently).
 */
async function isUniqueWithinSeries(
  slug: string,
  context: SlugValidationContext
): Promise<boolean> {
  const { document, getClient } = context
  const series = (document as { series?: string } | undefined)?.series
  if (!series) return true

  const client = getClient({ apiVersion })
  const id = document?._id?.replace(/^drafts\./, "") ?? ""
  const params = {
    draft: `drafts.${id}`,
    published: id,
    slug,
    series,
  }

  const query = `!defined(*[_type == "article" && series == $series && slug.current == $slug && !(_id in [$draft, $published])][0]._id)`
  return client.fetch<boolean>(query, params)
}

export const articleType = defineType({
  name: "article",
  title: "Article",
  type: "document",
  groups: [
    { name: "editorial", title: "Editorial Content", default: true },
    { name: "metadata", title: "Taxonomy & Relations" },
    { name: "references", title: "References & Sources" },
    { name: "seo", title: "SEO & Social Sharing" },
    { name: "workflow", title: "Editorial Workflow & Distribution" },
  ],
  fields: [
    defineField({
      name: "articleId",
      title: "Article ID / Issue Code",
      type: "string",
      group: "editorial",
      description: "Optional series identifier (e.g., NRN-001).",
      validation: (rule) => rule.max(32),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "editorial",
      validation: (rule) => rule.required().min(5).max(160),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle / Standfirst",
      type: "text",
      rows: 2,
      group: "editorial",
      description: "Optional standfirst displayed beneath the article title (defaults to Excerpt).",
      validation: (rule) => rule.max(360),
    }),
    defineField({
      name: "series",
      title: "Publication Series",
      type: "string",
      group: "editorial",
      description: "Determines the publication channel and URL route (/insights/<series>/<slug>).",
      options: {
        list: INSIGHTS_SERIES.map((item) => ({
          title: item.title,
          value: item.value,
        })),
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "editorial",
      description: "Clean URL slug, unique within the selected publication series.",
      options: {
        source: "title",
        maxLength: 96,
        isUnique: isUniqueWithinSeries,
      },
      validation: (rule) =>
        rule.required().custom((slug) => {
          const current = slug?.current
          if (!current) return "A slug is required."
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(current)) {
            return "Slug must use lowercase letters, numbers, and hyphens only."
          }
          return true
        }),
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      group: "editorial",
      description: "Concise editorial summary displayed on index cards and metadata fallbacks.",
      validation: (rule) => rule.required().min(20).max(360),
    }),
    defineField({
      name: "abstract",
      title: "Abstract / Executive Research Summary",
      type: "text",
      rows: 4,
      group: "editorial",
      description:
        "Optional executive summary or technical abstract displayed prominently on Research Notes.",
      validation: (rule) => rule.max(900),
    }),
    defineField({
      name: "evidenceBasis",
      title: "Evidence & Evaluation Context",
      type: "string",
      group: "editorial",
      description:
        "Optional badge distinguishing real-world deployment, lab benchmarks, simulation, or synthesis.",
      options: {
        list: [
          { title: "Published Research Analysis", value: "published-research-analysis" },
          { title: "Real-World Deployment", value: "production-deployment" },
          { title: "Lab Testing & Benchmark", value: "lab-benchmark" },
          { title: "Simulation Study", value: "simulation" },
          { title: "Lab + Field Evaluation", value: "hybrid" },
          { title: "Technical Synthesis", value: "synthesis" },
        ],
        layout: "dropdown",
      },
    }),
    defineField({
      name: "evaluationScopeNote",
      title: "Evaluation Scope Detail",
      type: "string",
      group: "editorial",
      description:
        "Optional concise clarification of what is published evidence vs. illustrative analysis.",
      validation: (rule) => rule.max(180),
    }),
    defineField({
      name: "researchHighlights",
      title: "Research Highlights",
      type: "array",
      group: "editorial",
      description:
        "Optional 2–5 crisp key findings shown near the top of a Research Note.",
      of: [{ type: "string" }],
      validation: (rule) => rule.max(5),
    }),
    defineField({
      name: "keyTakeaways",
      title: "Actionable Key Takeaways",
      type: "array",
      group: "editorial",
      description:
        "Optional practical summary points highlighted on Business Insights articles.",
      of: [{ type: "string" }],
      validation: (rule) => rule.max(6),
    }),
    defineField({
      name: "contextualSolution",
      title: "Contextual Nexus Solution Link",
      type: "object",
      group: "metadata",
      description:
        "Optional subtle contextual link to a relevant Nexus capability (primarily for Business Insights).",
      fields: [
        defineField({
          name: "title",
          title: "Heading",
          type: "string",
          validation: (rule) => rule.max(120),
        }),
        defineField({
          name: "description",
          title: "Brief Context",
          type: "text",
          rows: 2,
          validation: (rule) => rule.max(260),
        }),
        defineField({
          name: "href",
          title: "Internal Route",
          type: "string",
          description: "Relative Nexus route (e.g., /how-it-works, /solutions/nexus-intelligence, /team-access).",
          validation: (rule) =>
            rule.custom((value) => {
              if (!value) return true
              if (!value.startsWith("/") || value.startsWith("//")) {
                return "Use a relative internal path starting with /"
              }
              return true
            }),
        }),
        defineField({
          name: "ctaLabel",
          title: "Link Label",
          type: "string",
          validation: (rule) => rule.max(50),
        }),
      ],
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      group: "editorial",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          title: "Image Alt Text",
          type: "string",
          description: "Accessible description of the cover image (required when an image is set).",
          validation: (rule) =>
            rule.custom((value, context) => {
              const parent = context.parent as { asset?: unknown } | undefined
              if (parent?.asset && !value) {
                return "Image alt text is required when a cover image is uploaded."
              }
              return true
            }),
        }),
        defineField({
          name: "caption",
          title: "Caption",
          type: "string",
          validation: (rule) => rule.max(260),
        }),
        defineField({
          name: "credit",
          title: "Credit / Attribution",
          type: "string",
          validation: (rule) => rule.max(160),
        }),
      ],
    }),
    defineField({
      name: "body",
      title: "Main Body",
      type: "portableText",
      group: "editorial",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "author" }],
      group: "metadata",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publication Date",
      type: "datetime",
      group: "metadata",
      description: "Official publication timestamp displayed to readers.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "updatedAt",
      title: "Updated Date",
      type: "datetime",
      group: "metadata",
      description: "Optional last-revised date when a published article receives substantive updates.",
    }),
    defineField({
      name: "readingTimeMinutes",
      title: "Estimated Reading Time (Minutes — Optional Override)",
      type: "number",
      group: "metadata",
      description:
        "Leave empty to automatically calculate reading time from the article body word count (~220 wpm).",
      validation: (rule) => rule.min(1).max(120).integer(),
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      group: "metadata",
      of: [{ type: "reference", to: [{ type: "category" }] }],
      validation: (rule) => rule.max(4).unique(),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      group: "metadata",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
      validation: (rule) => rule.max(10).unique(),
    }),
    defineField({
      name: "featured",
      title: "Featured Article",
      type: "boolean",
      group: "metadata",
      description: "Highlight this article in the editorial spotlight on Insights index pages.",
      initialValue: false,
    }),
    defineField({
      name: "language",
      title: "Editorial Language",
      type: "string",
      group: "metadata",
      options: {
        list: [
          { title: "English (Canada)", value: "en-CA" },
          { title: "English (United States)", value: "en-US" },
        ],
        layout: "radio",
      },
      initialValue: "en-CA",
    }),
    defineField({
      name: "showAuthorBio",
      title: "Show Author Biography Card",
      type: "boolean",
      group: "metadata",
      description:
        "Optional toggle to display an expanded author bio card at the end of Research Notes (byline always appears in the header).",
      initialValue: false,
    }),
    defineField({
      name: "relatedArticles",
      title: "Related Articles",
      type: "array",
      group: "metadata",
      of: [
        {
          type: "reference",
          to: [{ type: "article" }],
          options: {
            filter: ({ document }) => {
              const id = document._id.replace(/^drafts\./, "")
              return {
                filter: "_id != $id && _id != $draftId",
                params: { id, draftId: `drafts.${id}` },
              }
            },
          },
        },
      ],
      validation: (rule) => rule.max(3).unique(),
    }),
    defineField({
      name: "references",
      title: "References & External Sources",
      type: "array",
      group: "references",
      description:
        "Structured citations, primary papers, industry reports, and external sources supporting this article.",
      of: [{ type: "reference", to: [{ type: "researchReference" }] }],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "seo",
      title: "SEO & Social Sharing",
      type: "object",
      group: "seo",
      fields: [
        defineField({
          name: "metaTitle",
          title: "SEO Title",
          type: "string",
          description: "Optional override for <title> and Open Graph title (defaults to Article Title).",
          validation: (rule) => rule.max(70).warning("Aim for 60–70 characters for search results."),
        }),
        defineField({
          name: "metaDescription",
          title: "SEO Description",
          type: "text",
          rows: 3,
          description: "Optional override for meta description (defaults to Excerpt).",
          validation: (rule) =>
            rule.max(165).warning("Aim for 140–160 characters for search snippets."),
        }),
        defineField({
          name: "ogImage",
          title: "Social Sharing Image",
          type: "image",
          description: "Recommended 1200×630px image for Open Graph / X cards (defaults to Cover Image).",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Social Image Alt Text",
              type: "string",
            }),
          ],
        }),
        defineField({
          name: "canonicalUrl",
          title: "Canonical URL Override (Optional)",
          type: "url",
          description:
            "Leave empty to automatically use https://www.nexus-research.tech/insights/<series>/<slug>. Only set if canonical authority belongs elsewhere.",
          validation: (rule) =>
            rule.uri({
              scheme: ["https"],
            }),
        }),
      ],
    }),
    defineField({
      name: "editorialWorkflow",
      title: "Editorial Workflow & Distribution (Internal Only)",
      type: "object",
      group: "workflow",
      description:
        "Internal publishing governance fields (Draft → Review → Founder Approval → Publish → Distribution). Never rendered on public pages.",
      fields: [
        defineField({
          name: "workflowStage",
          title: "Workflow Stage",
          type: "string",
          options: {
            list: [
              { title: "1. Draft", value: "draft" },
              { title: "2. Ready for Review", value: "in-review" },
              { title: "3. Founder Approved", value: "founder-approved" },
              { title: "4. Published — Pending Distribution", value: "ready-for-distribution" },
              { title: "5. Distributed", value: "distributed" },
            ],
            layout: "radio",
          },
          initialValue: "draft",
          validation: (rule) =>
            rule.custom((value) => {
              if (!value || value === "draft" || value === "in-review") {
                return "Reminder: Confirm editorial review and set stage to 'Founder Approved' before publishing."
              }
              return true
            }).warning(),
        }),
        defineField({
          name: "origin",
          title: "Draft Origin",
          type: "string",
          options: {
            list: [
              { title: "Human Editor / Founder", value: "human-editor" },
              { title: "Annalie Assisted Draft", value: "annalie-draft" },
              { title: "Migrated Approved Draft", value: "migrated-draft" },
            ],
            layout: "dropdown",
          },
          initialValue: "human-editor",
        }),
        defineField({
          name: "targetPublishDate",
          title: "Target Publication Date (Editorial Calendar)",
          type: "date",
          description:
            "Cadence guide: Research Notes weekly; Business Insights every two weeks.",
        }),
        defineField({
          name: "reviewNotes",
          title: "Review & Fact-Check Notes",
          type: "text",
          rows: 3,
          description: "Internal notes on technical verification, citations, or edits.",
        }),
        defineField({
          name: "approvedBy",
          title: "Approved By (Founder Sign-Off)",
          type: "string",
          description: "Record founder name when moving to Founder Approved.",
        }),
        defineField({
          name: "approvedAt",
          title: "Approval Timestamp",
          type: "datetime",
        }),
        defineField({
          name: "distribution",
          title: "Post-Publish Distribution Notes",
          type: "object",
          fields: [
            defineField({
              name: "socialTeaser",
              title: "Prepared Social Summary (LinkedIn / X / Facebook)",
              type: "text",
              rows: 3,
              description: "Optional share copy linking readers back to nexus-research.tech.",
              validation: (rule) => rule.max(320),
            }),
            defineField({
              name: "mediumSyndicationPlanned",
              title: "Plan Medium Syndication (Keep Nexus as Canonical URL)",
              type: "boolean",
              initialValue: false,
            }),
            defineField({
              name: "distributedChannels",
              title: "Distributed Channels",
              type: "array",
              of: [{ type: "string" }],
              options: {
                list: [
                  { title: "LinkedIn", value: "linkedin" },
                  { title: "X / Twitter", value: "x" },
                  { title: "Facebook", value: "facebook" },
                  { title: "Medium (Canonical Import)", value: "medium" },
                  { title: "Email / Newsletter", value: "newsletter" },
                ],
              },
            }),
          ],
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: "Publication Date, Newest",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
    {
      title: "Publication Date, Oldest",
      name: "publishedAtAsc",
      by: [{ field: "publishedAt", direction: "asc" }],
    },
    {
      title: "Title, A–Z",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      series: "series",
      authorName: "author.name",
      publishedAt: "publishedAt",
      featured: "featured",
      media: "coverImage",
    },
    prepare({ title, series, authorName, publishedAt, featured, media }) {
      const seriesLabel =
        series === "research-notes"
          ? "Research Notes"
          : series === "business-insights"
            ? "Business Insights"
            : "Unassigned"
      const dateStr = publishedAt
        ? new Date(publishedAt).toLocaleDateString("en-CA", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })
        : "No date"
      return {
        title: `${featured ? "★ " : ""}${title || "Untitled Article"}`,
        subtitle: [seriesLabel, authorName, dateStr].filter(Boolean).join(" · "),
        media,
      }
    },
  },
})
