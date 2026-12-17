import type { EditorialPortableTextNode } from "./types"

const WORDS_PER_MINUTE = 220

function countWords(text: string | undefined | null): number {
  if (!text) return 0
  const trimmed = text.trim()
  if (!trimmed) return 0
  return trimmed.split(/\s+/).length
}

/**
 * Calculates an estimated reading time in minutes from Portable Text blocks,
 * honoring an optional editorial override when explicitly set in Sanity.
 */
export function calculateReadingTime(
  body: EditorialPortableTextNode[] | undefined | null,
  overrideMinutes?: number | null
): number {
  if (typeof overrideMinutes === "number" && Number.isFinite(overrideMinutes) && overrideMinutes >= 1) {
    return Math.round(overrideMinutes)
  }

  if (!Array.isArray(body) || body.length === 0) {
    return 1
  }

  let words = 0
  let visualBlocks = 0

  for (const node of body) {
    if (!node || typeof node !== "object") continue

    switch (node._type) {
      case "block": {
        const children = Array.isArray(node.children) ? node.children : []
        for (const child of children) {
          if (child && typeof child === "object" && "text" in child && typeof child.text === "string") {
            words += countWords(child.text)
          }
        }
        break
      }
      case "pullQuote":
        words += countWords(node.quote) + countWords(node.attribution)
        break
      case "technicalCallout":
        words += countWords(node.title) + countWords(node.body)
        break
      case "editorialTable":
        if (Array.isArray(node.headers)) {
          for (const h of node.headers) words += countWords(h)
        }
        if (Array.isArray(node.rows)) {
          for (const row of node.rows) {
            if (Array.isArray(row.cells)) {
              for (const cell of row.cells) words += countWords(cell)
            }
          }
        }
        words += countWords(node.caption) + countWords(node.footnote)
        break
      case "codeBlock":
        words += Math.ceil(countWords(node.code) * 0.75) + countWords(node.caption)
        break
      case "editorialImage":
      case "figureDiagram":
        visualBlocks += 1
        words += countWords(node.caption)
        break
      case "embeddedMedia":
        visualBlocks += 1
        words += countWords(node.caption)
        break
      case "evidenceSplit":
        words += countWords(node.title) + countWords(node.evidence) + countWords(node.interpretation)
        break
      case "mathFormula":
        words += countWords(node.label) + countWords(node.expression) + countWords(node.note)
        break
      case "workflowComparison":
        words += countWords(node.title) + countWords(node.outcomeNote)
        if (Array.isArray(node.beforeSteps)) {
          for (const s of node.beforeSteps) words += countWords(s)
        }
        if (Array.isArray(node.afterSteps)) {
          for (const s of node.afterSteps) words += countWords(s)
        }
        break
      case "metricSummary":
        words += countWords(node.caption) + countWords(node.methodologyNote)
        if (Array.isArray(node.items)) {
          for (const item of node.items) {
            words += countWords(item.label) + countWords(item.value) + countWords(item.context)
          }
        }
        break
      default:
        break
    }
  }

  // Add ~12 seconds per technical figure/image
  const totalMinutes = words / WORDS_PER_MINUTE + visualBlocks * 0.2
  return Math.max(1, Math.round(totalMinutes))
}
