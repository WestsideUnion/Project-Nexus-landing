import { defineField, defineType } from "sanity"

export const authorType = defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      validation: (rule) => rule.required().min(2).max(120),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Professional Title",
      type: "string",
      description: "e.g., Principal AI Researcher, Head of Applied Operations",
      validation: (rule) => rule.required().max(140),
    }),
    defineField({
      name: "bio",
      title: "Biography",
      type: "text",
      rows: 4,
      description: "Concise editorial biography shown on article pages.",
      validation: (rule) => rule.max(600),
    }),
    defineField({
      name: "portrait",
      title: "Portrait",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative Text",
          type: "string",
          description: "Accessible description of the author portrait.",
          validation: (rule) =>
            rule.custom((value, context) => {
              const parent = context.parent as { asset?: unknown } | undefined
              if (parent?.asset && !value) {
                return "Alternative text is required when a portrait is uploaded."
              }
              return true
            }),
        }),
      ],
    }),
    defineField({
      name: "links",
      title: "Professional & Social Links",
      type: "array",
      of: [
        {
          type: "object",
          name: "authorLink",
          title: "Link",
          fields: [
            defineField({
              name: "platform",
              title: "Platform",
              type: "string",
              options: {
                list: [
                  { title: "Website", value: "website" },
                  { title: "LinkedIn", value: "linkedin" },
                  { title: "X / Twitter", value: "x" },
                  { title: "GitHub", value: "github" },
                  { title: "Google Scholar", value: "scholar" },
                  { title: "ORCID", value: "orcid" },
                ],
                layout: "dropdown",
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "label",
              title: "Display Label",
              type: "string",
              description: "Optional custom label (defaults to platform name).",
              validation: (rule) => rule.max(60),
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (rule) =>
                rule
                  .required()
                  .uri({ scheme: ["https"] })
                  .error("Author links must use a valid https:// URL."),
            }),
          ],
          preview: {
            select: {
              title: "label",
              platform: "platform",
              subtitle: "url",
            },
            prepare({ title, platform, subtitle }) {
              return {
                title: title || platform || "Link",
                subtitle,
              }
            },
          },
        },
      ],
      validation: (rule) => rule.max(6),
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "role",
      media: "portrait",
    },
  },
})
