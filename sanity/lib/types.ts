import type { PortableTextBlock } from "sanity"
import type { InsightsSeriesSlug } from "../env"

export interface SanityImageAssetRef {
  _ref?: string
  _id?: string
  url?: string
  metadata?: {
    lqip?: string
    dimensions?: {
      width: number
      height: number
      aspectRatio: number
    }
  }
}

export interface SanityImageObject {
  _type?: "image" | "editorialImage"
  asset?: SanityImageAssetRef
  crop?: {
    top: number
    bottom: number
    left: number
    right: number
  }
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
  alt?: string
  caption?: string
  credit?: string
  layout?: "standard" | "wide"
}

export interface AuthorLink {
  _key?: string
  platform: "website" | "linkedin" | "x" | "github" | "scholar" | "orcid"
  label?: string
  url: string
}

export interface InsightsAuthor {
  _id: string
  name: string
  slug: string
  role: string
  bio?: string
  portrait?: SanityImageObject
  links?: AuthorLink[]
}

export interface InsightsCategory {
  _id: string
  title: string
  slug: string
  description?: string
  seriesScope?: "all" | InsightsSeriesSlug
}

export interface InsightsReference {
  _id: string
  title: string
  authorsOrOrganization: string
  publishedDate?: string
  url?: string
  pdfUrl?: string
  arxivId?: string
  arxivUrl?: string
  doi?: string
  publicationStatus?: string
  citationDetails?: string
  notes?: string
}

export interface PullQuoteBlock {
  _type: "pullQuote"
  _key: string
  quote: string
  attribution?: string
  roleOrSource?: string
}

export interface TechnicalCalloutBlock {
  _type: "technicalCallout"
  _key: string
  variant: "note" | "insight" | "architecture" | "methodology" | "warning"
  title: string
  body: string
}

export interface EditorialTableBlock {
  _type: "editorialTable"
  _key: string
  caption?: string
  headers: string[]
  columnAlignments?: Array<"left" | "right" | "center">
  rows: Array<{
    _key?: string
    cells: string[]
  }>
  footnote?: string
}

export interface CodeBlockValue {
  _type: "codeBlock"
  _key: string
  filename?: string
  language?: string
  code: string
  caption?: string
}

export interface FigureDiagramBlock {
  _type: "figureDiagram"
  _key: string
  label?: string
  title: string
  image: SanityImageObject
  alt: string
  caption?: string
  source?: string
}

export interface EmbeddedMediaBlock {
  _type: "embeddedMedia"
  _key: string
  provider: "youtube" | "vimeo" | "loom" | "figma"
  url: string
  title: string
  caption?: string
}

export type EvidenceBasis =
  | "published-research-analysis"
  | "production-deployment"
  | "lab-benchmark"
  | "simulation"
  | "hybrid"
  | "synthesis"

export interface EvidenceSplitBlock {
  _type: "evidenceSplit"
  _key: string
  title?: string
  basis?: "published-research-analysis" | "production-deployment" | "lab-benchmark" | "simulation"
  evidenceHeading?: string
  evidence: string
  interpretationHeading?: string
  interpretation: string
}

export interface MathFormulaBlock {
  _type: "mathFormula"
  _key: string
  label?: string
  expression: string
  note?: string
}

export interface WorkflowComparisonBlock {
  _type: "workflowComparison"
  _key: string
  title: string
  beforeLabel?: string
  beforeSteps: string[]
  afterLabel?: string
  afterSteps: string[]
  outcomeNote?: string
}

export interface MetricSummaryBlock {
  _type: "metricSummary"
  _key: string
  caption?: string
  items: Array<{
    _key?: string
    label: string
    value: string
    context?: string
  }>
  methodologyNote?: string
}

export interface ContextualSolutionLink {
  title?: string
  description?: string
  href?: string
  ctaLabel?: string
}

export type EditorialPortableTextNode =
  | (Omit<PortableTextBlock, "_type"> & { _type: "block" })
  | (SanityImageObject & { _key: string; _type: "editorialImage" })
  | PullQuoteBlock
  | TechnicalCalloutBlock
  | EditorialTableBlock
  | CodeBlockValue
  | FigureDiagramBlock
  | EmbeddedMediaBlock
  | EvidenceSplitBlock
  | MathFormulaBlock
  | WorkflowComparisonBlock
  | MetricSummaryBlock

export interface ArticleSeo {
  metaTitle?: string
  metaDescription?: string
  ogImage?: SanityImageObject
  canonicalUrl?: string
}

export interface InsightsArticleSummary {
  _id: string
  articleId?: string
  title: string
  subtitle?: string
  slug: string
  series: InsightsSeriesSlug
  excerpt: string
  evidenceBasis?: EvidenceBasis
  evaluationScopeNote?: string
  coverImage?: SanityImageObject
  author?: Pick<InsightsAuthor, "_id" | "name" | "slug" | "role" | "portrait">
  publishedAt: string
  updatedAt?: string
  readingTimeMinutes: number
  categories?: InsightsCategory[]
  tags?: string[]
  featured?: boolean
  language?: string
}

export interface InsightsArticleDetail extends InsightsArticleSummary {
  author?: InsightsAuthor
  abstract?: string
  researchHighlights?: string[]
  keyTakeaways?: string[]
  contextualSolution?: ContextualSolutionLink
  showAuthorBio?: boolean
  body: EditorialPortableTextNode[]
  references?: InsightsReference[]
  relatedArticles?: InsightsArticleSummary[]
  seo?: ArticleSeo
}

export interface PublishedArticleSlugRecord {
  slug: string
  series: InsightsSeriesSlug
  publishedAt?: string
  updatedAt?: string
}
