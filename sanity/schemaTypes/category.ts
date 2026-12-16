import { defineField, defineType } from "sanity"

export const categoryType = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Category Name",
      type: "string",
      validation: (rule) => rule.required().min(2).max(60),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 64,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 2,
      validation: (rule) => rule.max(240),
    }),
    defineField({
      name: "seriesScope",
      title: "Publication Scope",
      type: "string",
      description: "Optional: limit this category primarily to one publication series.",
      options: {
        list: [
          { title: "All Insights", value: "all" },
          { title: "Nexus Research Notes", value: "research-notes" },
          { title: "Nexus Business Insights", value: "business-insights" },
        ],
        layout: "radio",
      },
      initialValue: "all",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "description",
    },
  },
})
