import type { EditorialPortableTextNode } from "./types"

export interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

/**
 * Extracts deterministic H2/H3 section headings from Portable Text blocks
 * for the Research Notes Table of Contents.
 */
export function extractTocHeadings(
  body: EditorialPortableTextNode[] | undefined | null
): TocHeading[] {
  if (!Array.isArray(body)) return []

  const seen = new Map<string, number>()
  const headings: TocHeading[] = []

  const pushHeading = (text: string, level: 2 | 3) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const baseId = slugifyHeading(trimmed) || "section"
    const count = seen.get(baseId) ?? 0
    seen.set(baseId, count + 1)
    const id = count === 0 ? baseId : `${baseId}-${count + 1}`
    headings.push({ id, text: trimmed, level })
  }

  for (const node of body) {
    if (!node) continue
    if (node._type === "evidenceSplit") {
      pushHeading(node.evidenceHeading || "Observed Evidence", 3)
      pushHeading(node.interpretationHeading || "Engineering Interpretation", 3)
      continue
    }
    if (node._type !== "block") continue
    const style = node.style
    if (style !== "h2" && style !== "h3") continue

    const children = Array.isArray(node.children) ? node.children : []
    const text = children
      .map((child) =>
        child && typeof child === "object" && "text" in child && typeof child.text === "string"
          ? child.text
          : ""
      )
      .join("")
      .trim()

    if (!text) continue
    pushHeading(text, style === "h2" ? 2 : 3)
  }

  return headings
}
