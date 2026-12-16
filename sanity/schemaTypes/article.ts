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
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "editorial",
      validation: (rule) => rule.required().min(5).max(160),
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
