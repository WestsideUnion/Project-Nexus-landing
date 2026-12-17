import { defineField, defineType } from "sanity"

const PUBLICATION_STATUS_OPTIONS = [
  { title: "Peer-Reviewed Publication", value: "peer-reviewed" },
  { title: "Preprint", value: "preprint" },
  { title: "Industry Report", value: "industry-report" },
  { title: "Technical Standard / Specification", value: "technical-standard" },
  { title: "Government / Regulatory Filing", value: "regulatory" },
  { title: "Working Paper", value: "working-paper" },
  { title: "Whitepaper", value: "whitepaper" },
  { title: "Technical Documentation / Release", value: "technical-doc" },
  { title: "Press / Market Analysis", value: "press" },
]

export const researchReferenceType = defineType({
  name: "researchReference",
  title: "Research Reference",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Source Title",
      type: "string",
      description: "Full title of the paper, report, standard, or external source.",
      validation: (rule) => rule.required().min(3).max(300),
    }),
    defineField({
      name: "authorsOrOrganization",
      title: "Authors or Organization",
      type: "string",
      description: "e.g., Vaswani et al., Statistics Canada, NIST, or Nexus Research Team.",
      validation: (rule) => rule.required().max(240),
    }),
    defineField({
      name: "publishedDate",
      title: "Original Publication Date",
      type: "string",
      description: "Use ISO format where available: YYYY-MM-DD, YYYY-MM, or YYYY.",
      validation: (rule) =>
        rule
          .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, { name: "ISO date or year" })
          .warning("Prefer YYYY-MM-DD, YYYY-MM, or YYYY format."),
    }),
    defineField({
      name: "url",
      title: "Original URL",
      type: "url",
      description: "Direct link to the primary source (https:// preferred).",
      validation: (rule) =>
        rule.uri({
          scheme: ["https", "http"],
        }),
    }),
    defineField({
      name: "pdfUrl",
      title: "Full-Text PDF URL",
      type: "url",
      description: "Optional direct link to the full-text PDF version of the source.",
      validation: (rule) =>
        rule.uri({
          scheme: ["https", "http"],
        }),
    }),
    defineField({
      name: "arxivId",
      title: "arXiv Identifier",
      type: "string",
      description: "Optional arXiv identifier (e.g., 2406.12045v1).",
      validation: (rule) => rule.max(64),
    }),
    defineField({
      name: "arxivUrl",
      title: "arXiv URL",
      type: "url",
      description: "Optional canonical arXiv abstract URL.",
      validation: (rule) =>
        rule.uri({
          scheme: ["https", "http"],
        }),
    }),
    defineField({
      name: "doi",
      title: "DOI",
      type: "string",
      description: "Digital Object Identifier without prefix (e.g., 10.48550/arXiv.2301.00001).",
      validation: (rule) =>
        rule.custom((value) => {
          if (!value) return true
          const cleaned = value.trim()
          if (!/^10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+$/.test(cleaned)) {
            return "Enter a valid DOI starting with 10.xxxx/..."
          }
          return true
        }),
    }),
    defineField({
      name: "publicationStatus",
      title: "Publication Status",
      type: "string",
      options: {
        list: PUBLICATION_STATUS_OPTIONS,
        layout: "dropdown",
      },
      initialValue: "peer-reviewed",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "citationDetails",
      title: "Citation Details",
      type: "string",
      description: "Optional venue, journal, volume/issue, page range, or publisher.",
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: "notes",
      title: "Editorial Notes",
      type: "text",
      rows: 3,
      description: "Optional context on relevance, methodology limitations, or version accessed.",
      validation: (rule) => rule.max(600),
    }),
  ],
  preview: {
    select: {
      title: "title",
      authors: "authorsOrOrganization",
      date: "publishedDate",
      status: "publicationStatus",
    },
    prepare({ title, authors, date, status }) {
      const meta = [authors, date, status].filter(Boolean).join(" · ")
      return {
        title: title || "Untitled Reference",
        subtitle: meta,
      }
    },
  },
})
