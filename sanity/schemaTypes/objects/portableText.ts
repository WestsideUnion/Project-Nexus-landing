import { defineArrayMember, defineField, defineType } from "sanity"

const ALLOWED_EMBED_HOSTS: Record<string, string[]> = {
  youtube: ["youtube.com", "www.youtube.com", "youtu.be", "www.youtube-nocookie.com"],
  vimeo: ["vimeo.com", "player.vimeo.com"],
  loom: ["loom.com", "www.loom.com"],
  figma: ["figma.com", "www.figma.com"],
}

export const portableTextType = defineType({
  name: "portableText",
  title: "Editorial Body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
        { title: "Heading 4", value: "h4" },
        { title: "Blockquote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
          { title: "Underline", value: "underline" },
          { title: "Strike", value: "strike-through" },
          { title: "Inline Code", value: "code" },
          { title: "Superscript", value: "sup" },
        ],
        annotations: [
          {
            name: "link",
            type: "object",
            title: "Link",
            fields: [
              defineField({
                name: "href",
                title: "URL",
                type: "string",
                validation: (rule) =>
                  rule.required().custom((value) => {
                    if (!value) return "A URL or anchor is required."
                    if (value.startsWith("#") && /^#[a-zA-Z0-9_-]+$/.test(value)) return true
                    if (value.startsWith("/") && !value.startsWith("//")) return true
                    try {
                      const parsed = new URL(value)
                      if (
                        parsed.protocol === "https:" ||
                        parsed.protocol === "http:" ||
                        parsed.protocol === "mailto:"
                      ) {
                        return true
                      }
                    } catch {
                      // invalid URL
                    }
                    return "Links must be relative paths, #anchors, or use https://, http://, or mailto:"
                  }),
              }),
              defineField({
                name: "openInNewTab",
                title: "Open in new tab",
                type: "boolean",
                initialValue: false,
              }),
            ],
          },
        ],
      },
    }),

    // Editorial Image with caption & credit
    defineArrayMember({
      type: "image",
      name: "editorialImage",
      title: "Image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative Text",
          type: "string",
          description: "Required for accessibility and SEO.",
          validation: (rule) => rule.required().min(3).max(240),
        }),
        defineField({
          name: "caption",
          title: "Caption",
          type: "string",
          validation: (rule) => rule.max(300),
        }),
        defineField({
          name: "credit",
          title: "Source / Credit",
          type: "string",
          validation: (rule) => rule.max(160),
        }),
        defineField({
          name: "layout",
          title: "Display Width",
          type: "string",
          options: {
            list: [
              { title: "Standard (Article Column)", value: "standard" },
              { title: "Wide Breakout", value: "wide" },
            ],
            layout: "radio",
          },
          initialValue: "standard",
        }),
      ],
    }),

    // Pull Quote
    defineArrayMember({
      type: "object",
      name: "pullQuote",
      title: "Pull Quote",
      fields: [
        defineField({
          name: "quote",
          title: "Quote Text",
          type: "text",
          rows: 3,
          validation: (rule) => rule.required().min(10).max(500),
        }),
        defineField({
          name: "attribution",
          title: "Attribution",
          type: "string",
          description: "Optional speaker, author, or report name.",
          validation: (rule) => rule.max(140),
        }),
        defineField({
          name: "roleOrSource",
          title: "Role or Source Context",
          type: "string",
          validation: (rule) => rule.max(180),
        }),
      ],
      preview: {
        select: {
          title: "quote",
          subtitle: "attribution",
        },
        prepare({ title, subtitle }) {
          return {
            title: title ? `“${title}”` : "Pull Quote",
            subtitle: subtitle || "Pull Quote",
          }
        },
      },
    }),

    // Technical Callout
    defineArrayMember({
      type: "object",
      name: "technicalCallout",
      title: "Technical Callout",
      fields: [
        defineField({
          name: "variant",
          title: "Callout Style",
          type: "string",
          options: {
            list: [
              { title: "Research Note", value: "note" },
              { title: "Key Takeaway / Insight", value: "insight" },
              { title: "System Architecture", value: "architecture" },
              { title: "Methodology", value: "methodology" },
              { title: "Caveat / Limitation", value: "warning" },
            ],
            layout: "dropdown",
          },
          initialValue: "note",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "title",
          title: "Heading",
          type: "string",
          validation: (rule) => rule.required().max(140),
        }),
        defineField({
          name: "body",
          title: "Content",
          type: "text",
          rows: 4,
          validation: (rule) => rule.required().max(1500),
        }),
      ],
      preview: {
        select: {
          title: "title",
          variant: "variant",
        },
        prepare({ title, variant }) {
          return {
            title: title || "Technical Callout",
            subtitle: `Callout · ${variant || "note"}`,
          }
        },
      },
    }),

    // Structured Data Table
    defineArrayMember({
      type: "object",
      name: "editorialTable",
      title: "Table",
      fields: [
        defineField({
          name: "caption",
          title: "Table Caption",
          type: "string",
          validation: (rule) => rule.max(240),
        }),
        defineField({
          name: "headers",
          title: "Column Headers",
          type: "array",
          of: [{ type: "string" }],
          validation: (rule) => rule.required().min(2).max(8),
        }),
        defineField({
          name: "columnAlignments",
          title: "Column Alignments (Optional)",
          type: "array",
          of: [
            {
              type: "string",
              options: {
                list: [
                  { title: "Left", value: "left" },
                  { title: "Right", value: "right" },
                  { title: "Center", value: "center" },
                ],
              },
            },
          ],
          description: "Optional per-column text alignment matching header order (e.g., right for numeric shares).",
        }),
        defineField({
          name: "rows",
          title: "Rows",
          type: "array",
          of: [
            {
              type: "object",
              name: "tableRow",
              title: "Row",
              fields: [
                defineField({
                  name: "cells",
                  title: "Cells (match header column order)",
                  type: "array",
                  of: [{ type: "string" }],
                  validation: (rule) => rule.required().min(1),
                }),
              ],
              preview: {
                select: { cells: "cells" },
                prepare({ cells }) {
                  return {
                    title: Array.isArray(cells) ? cells.join(" | ") : "Empty row",
                  }
                },
              },
            },
          ],
          validation: (rule) => rule.required().min(1),
        }),
        defineField({
          name: "footnote",
          title: "Footnote / Data Source",
          type: "string",
          validation: (rule) => rule.max(260),
        }),
      ],
      preview: {
        select: {
          caption: "caption",
          headers: "headers",
          rows: "rows",
        },
        prepare({ caption, headers, rows }) {
          const cols = Array.isArray(headers) ? headers.length : 0
          const rowCount = Array.isArray(rows) ? rows.length : 0
          return {
            title: caption || "Editorial Table",
            subtitle: `${cols} columns · ${rowCount} rows`,
          }
        },
      },
    }),

    // Code Block
    defineArrayMember({
      type: "object",
      name: "codeBlock",
      title: "Code Block",
      fields: [
        defineField({
          name: "filename",
          title: "Filename or Label",
          type: "string",
          description: "Optional filename or snippet label (e.g., orchestrator.ts).",
          validation: (rule) => rule.max(120),
        }),
        defineField({
          name: "language",
          title: "Language",
          type: "string",
          options: {
            list: [
              { title: "TypeScript", value: "typescript" },
              { title: "JavaScript", value: "javascript" },
              { title: "Python", value: "python" },
              { title: "JSON", value: "json" },
              { title: "SQL", value: "sql" },
              { title: "GROQ", value: "groq" },
              { title: "Bash / Shell", value: "bash" },
              { title: "YAML", value: "yaml" },
              { title: "Plain Text", value: "text" },
            ],
            layout: "dropdown",
          },
          initialValue: "typescript",
        }),
        defineField({
          name: "code",
          title: "Code",
          type: "text",
          rows: 10,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "caption",
          title: "Caption",
          type: "string",
          validation: (rule) => rule.max(260),
        }),
      ],
      preview: {
        select: {
          filename: "filename",
          language: "language",
        },
        prepare({ filename, language }) {
          return {
            title: filename || "Code Block",
            subtitle: language ? `Code · ${language}` : "Code Block",
          }
        },
      },
    }),

    // Figure / Technical Diagram
    defineArrayMember({
      type: "object",
      name: "figureDiagram",
      title: "Figure / Diagram",
      fields: [
        defineField({
          name: "label",
          title: "Figure Label",
          type: "string",
          description: "e.g., Figure 1, Diagram 2A",
          validation: (rule) => rule.max(40),
        }),
        defineField({
          name: "title",
          title: "Figure Title",
          type: "string",
          validation: (rule) => rule.required().max(180),
        }),
        defineField({
          name: "image",
          title: "Diagram / Chart Image",
          type: "image",
          options: { hotspot: true },
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "alt",
          title: "Accessible Diagram Description",
          type: "string",
          description: "Describe the structure and key takeaway of the figure for screen readers.",
          validation: (rule) => rule.required().min(5).max(360),
        }),
        defineField({
          name: "caption",
          title: "Caption / Analysis",
          type: "text",
          rows: 2,
          validation: (rule) => rule.max(400),
        }),
        defineField({
          name: "source",
          title: "Source / Attribution",
          type: "string",
          validation: (rule) => rule.max(180),
        }),
      ],
      preview: {
        select: {
          label: "label",
          title: "title",
          media: "image",
        },
        prepare({ label, title, media }) {
          return {
            title: [label, title].filter(Boolean).join(": ") || "Figure / Diagram",
            subtitle: "Figure / Diagram",
            media,
          }
        },
      },
    }),

    // Secured Allowlisted Embedded Media (no raw HTML)
    defineArrayMember({
      type: "object",
      name: "embeddedMedia",
      title: "Embedded Media",
      description: "Only allowlisted HTTPS providers (YouTube, Vimeo, Loom, Figma) are permitted.",
      fields: [
        defineField({
          name: "provider",
          title: "Provider",
          type: "string",
          options: {
            list: [
              { title: "YouTube", value: "youtube" },
              { title: "Vimeo", value: "vimeo" },
              { title: "Loom", value: "loom" },
              { title: "Figma", value: "figma" },
            ],
            layout: "radio",
          },
          initialValue: "youtube",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "url",
          title: "Media URL",
          type: "url",
          validation: (rule) =>
            rule.required().custom((value, context) => {
              if (!value) return "A media URL is required."
              const parent = context.parent as { provider?: string } | undefined
              const provider = parent?.provider || "youtube"
              try {
                const parsed = new URL(value)
                if (parsed.protocol !== "https:") {
                  return "Embedded media URLs must use https://"
                }
                const allowed = ALLOWED_EMBED_HOSTS[provider] || []
                if (!allowed.includes(parsed.hostname.toLowerCase())) {
                  return `URL host "${parsed.hostname}" is not allowed for provider "${provider}".`
                }
                return true
              } catch {
                return "Enter a valid https:// URL."
              }
            }),
        }),
        defineField({
          name: "title",
          title: "Accessible Embed Title",
          type: "string",
          validation: (rule) => rule.required().min(3).max(160),
        }),
        defineField({
          name: "caption",
          title: "Caption",
          type: "string",
          validation: (rule) => rule.max(280),
        }),
      ],
      preview: {
        select: {
          title: "title",
          provider: "provider",
          url: "url",
        },
        prepare({ title, provider, url }) {
          return {
            title: title || "Embedded Media",
            subtitle: [provider?.toUpperCase(), url].filter(Boolean).join(" · "),
          }
        },
      },
    }),

    // Evidence vs. Interpretation Split (Research Notes)
    defineArrayMember({
      type: "object",
      name: "evidenceSplit",
      title: "Evidence vs. Interpretation",
      description: "Explicitly separates observed measurements from engineering interpretation.",
      fields: [
        defineField({
          name: "title",
          title: "Section Title",
          type: "string",
          validation: (rule) => rule.max(140),
        }),
        defineField({
          name: "basis",
          title: "Evaluation Basis",
          type: "string",
          options: {
            list: [
              { title: "Published Research Analysis", value: "published-research-analysis" },
              { title: "Real-World Deployment", value: "production-deployment" },
              { title: "Lab Testing & Benchmark", value: "lab-benchmark" },
              { title: "Simulation Study", value: "simulation" },
            ],
          },
        }),
        defineField({
          name: "evidenceHeading",
          title: "Evidence Label",
          type: "string",
          initialValue: "Observed Evidence",
        }),
        defineField({
          name: "evidence",
          title: "Observed Evidence & Measurements",
          type: "text",
          rows: 4,
          validation: (rule) => rule.required().max(1200),
        }),
        defineField({
          name: "interpretationHeading",
          title: "Interpretation Label",
          type: "string",
          initialValue: "Engineering Interpretation",
        }),
        defineField({
          name: "interpretation",
          title: "Interpretation & Practical Implications",
          type: "text",
          rows: 4,
          validation: (rule) => rule.required().max(1200),
        }),
      ],
      preview: {
        select: { title: "title", basis: "basis" },
        prepare({ title, basis }) {
          return {
            title: title || "Evidence vs. Interpretation",
            subtitle: basis ? `Split · ${basis}` : "Evidence vs. Interpretation",
          }
        },
      },
    }),

    // Before & After Workflow Comparison (Business Insights)
    defineArrayMember({
      type: "object",
      name: "workflowComparison",
      title: "Before & After Workflow",
      description: "Structured comparison showing operational workflow before and after improvement.",
      fields: [
        defineField({
          name: "title",
          title: "Comparison Title",
          type: "string",
          validation: (rule) => rule.required().max(160),
        }),
        defineField({
          name: "beforeLabel",
          title: "Before Label",
          type: "string",
          initialValue: "Before: Manual Process",
        }),
        defineField({
          name: "beforeSteps",
          title: "Before Steps",
          type: "array",
          of: [{ type: "string" }],
          validation: (rule) => rule.required().min(2).max(6),
        }),
        defineField({
          name: "afterLabel",
          title: "After Label",
          type: "string",
          initialValue: "After: Structured Workflow",
        }),
        defineField({
          name: "afterSteps",
          title: "After Steps",
          type: "array",
          of: [{ type: "string" }],
          validation: (rule) => rule.required().min(2).max(6),
        }),
        defineField({
          name: "outcomeNote",
          title: "Practical Takeaway / Note",
          type: "string",
          validation: (rule) => rule.max(260),
        }),
      ],
      preview: {
        select: { title: "title" },
        prepare({ title }) {
          return {
            title: title || "Before & After Workflow",
            subtitle: "Workflow Illustration",
          }
        },
      },
    }),

    // Mathematical Formula / Illustrative Equation Block
    defineArrayMember({
      type: "object",
      name: "mathFormula",
      title: "Mathematical Expression",
      description: "Displayed equation or calculation block with tabular numerals and optional scope label.",
      fields: [
        defineField({
          name: "label",
          title: "Scope Label (Optional)",
          type: "string",
          description: "e.g., Hypothetical Mathematical Illustration",
          validation: (rule) => rule.max(120),
        }),
        defineField({
          name: "expression",
          title: "Mathematical Expression",
          type: "string",
          description: "Displayed expression (supports ^n superscripts, e.g., P(all stages succeed) = 0.95^5 ≈ 77.38%).",
          validation: (rule) => rule.required().max(260),
        }),
        defineField({
          name: "note",
          title: "Explanatory Note (Optional)",
          type: "string",
          validation: (rule) => rule.max(300),
        }),
      ],
      preview: {
        select: { title: "expression", subtitle: "label" },
        prepare({ title, subtitle }) {
          return {
            title: title || "Mathematical Expression",
            subtitle: subtitle || "Formula Block",
          }
        },
      },
    }),

    // Compact Metric / Infographic Strip
    defineArrayMember({
      type: "object",
      name: "metricSummary",
      title: "Metric / Infographic Strip",
      description: "Compact structured data strip for reported metrics or operational benchmarks.",
      fields: [
        defineField({
          name: "caption",
          title: "Title / Caption",
          type: "string",
          validation: (rule) => rule.max(160),
        }),
        defineField({
          name: "items",
          title: "Metrics (2 to 4)",
          type: "array",
          of: [
            {
              type: "object",
              name: "metricItem",
              fields: [
                defineField({
                  name: "label",
                  title: "Label",
                  type: "string",
                  validation: (rule) => rule.required().max(60),
                }),
                defineField({
                  name: "value",
                  title: "Value",
                  type: "string",
                  validation: (rule) => rule.required().max(40),
                }),
                defineField({
                  name: "context",
                  title: "Context / Unit",
                  type: "string",
                  validation: (rule) => rule.max(120),
                }),
              ],
            },
          ],
          validation: (rule) => rule.required().min(2).max(4),
        }),
        defineField({
          name: "methodologyNote",
          title: "Source / Methodology Note",
          type: "string",
          validation: (rule) => rule.max(260),
        }),
      ],
      preview: {
        select: { caption: "caption", items: "items" },
        prepare({ caption, items }) {
          const count = Array.isArray(items) ? items.length : 0
          return {
            title: caption || "Metric Strip",
            subtitle: `${count} reported metrics`,
          }
        },
      },
    }),
  ],
})
