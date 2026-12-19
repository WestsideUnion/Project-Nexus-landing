import { defineQuery } from "next-sanity"

const IMAGE_PROJECTION = /* groq */ `{
  ...,
  asset->{
    _id,
    url,
    metadata {
      lqip,
      dimensions {
        width,
        height,
        aspectRatio
      }
    }
  }
}`

const ARTICLE_SUMMARY_FIELDS = /* groq */ `
  _id,
  articleId,
  title,
  subtitle,
  "slug": slug.current,
  series,
  excerpt,
  evidenceBasis,
  evaluationScopeNote,
  coverImage ${IMAGE_PROJECTION},
  "author": author->{
    _id,
    name,
    "slug": slug.current,
    role,
    portrait ${IMAGE_PROJECTION}
  },
  publishedAt,
  updatedAt,
  "readingTimeOverride": readingTimeMinutes,
  "bodyWordSource": body,
  "categories": categories[]->{
    _id,
    title,
    "slug": slug.current,
    description,
    seriesScope
  },
  tags,
  featured
`

/**
 * Strictly published & live articles (defense-in-depth exclusion of drafts.*
 * and future-scheduled articles whose publishedAt timestamp is still ahead).
 */
export const PUBLISHED_ARTICLES_QUERY = defineQuery(/* groq */ `
  *[
    _type == "article" &&
    !(_id in path("drafts.**")) &&
    defined(slug.current) &&
    defined(series) &&
    defined(publishedAt) &&
    dateTime(publishedAt) <= dateTime(now()) &&
    ($series == "" || series == $series) &&
    ($category == "" || $category in categories[]->slug.current)
  ] | order(coalesce(featured, false) desc, publishedAt desc) {
    ${ARTICLE_SUMMARY_FIELDS}
  }
`)

/**
 * Draft-aware article list (used ONLY when Next.js Draft Mode is active).
 */
export const PREVIEW_ARTICLES_QUERY = defineQuery(/* groq */ `
  *[
    _type == "article" &&
    defined(slug.current) &&
    defined(series) &&
    ($series == "" || series == $series) &&
    ($category == "" || $category in categories[]->slug.current)
  ] | order(coalesce(featured, false) desc, publishedAt desc) {
    ${ARTICLE_SUMMARY_FIELDS}
  }
`)

const ARTICLE_DETAIL_FIELDS = /* groq */ `
  _id,
  articleId,
  title,
  subtitle,
  "slug": slug.current,
  series,
  excerpt,
  abstract,
  evidenceBasis,
  evaluationScopeNote,
  language,
  showAuthorBio,
  researchHighlights,
  keyTakeaways,
  contextualSolution {
    title,
    description,
    href,
    ctaLabel
  },
  coverImage ${IMAGE_PROJECTION},
  "author": author->{
    _id,
    name,
    "slug": slug.current,
    role,
    bio,
    portrait ${IMAGE_PROJECTION},
    links[] {
      _key,
      platform,
      label,
      url
    }
  },
  publishedAt,
  updatedAt,
  "readingTimeOverride": readingTimeMinutes,
  body[] {
    ...,
    _type == "editorialImage" => ${IMAGE_PROJECTION},
    _type == "figureDiagram" => {
      ...,
      image ${IMAGE_PROJECTION}
    }
  },
  "categories": categories[]->{
    _id,
    title,
    "slug": slug.current,
    description,
    seriesScope
  },
  tags,
  featured,
  "references": references[]->{
    _id,
    title,
    authorsOrOrganization,
    publishedDate,
    url,
    pdfUrl,
    arxivId,
    arxivUrl,
    doi,
    publicationStatus,
    citationDetails,
    notes
  },
  "relatedArticles": relatedArticles[
    !(_id in path("drafts.**")) &&
    defined(publishedAt) &&
    dateTime(publishedAt) <= dateTime(now())
  ]->{
    _id,
    title,
    "slug": slug.current,
    series,
    excerpt,
    evidenceBasis,
    coverImage ${IMAGE_PROJECTION},
    "author": author->{
      _id,
      name,
      "slug": slug.current,
      role,
      portrait ${IMAGE_PROJECTION}
    },
    publishedAt,
    updatedAt,
    "readingTimeOverride": readingTimeMinutes,
    "bodyWordSource": body,
    "categories": categories[]->{
      _id,
      title,
      "slug": slug.current
    },
    tags,
    featured
  },
  seo {
    metaTitle,
    metaDescription,
    ogImage ${IMAGE_PROJECTION},
    canonicalUrl
  }
`

export const PUBLISHED_ARTICLE_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[
    _type == "article" &&
    !(_id in path("drafts.**")) &&
    defined(publishedAt) &&
    dateTime(publishedAt) <= dateTime(now()) &&
    series == $series &&
    slug.current == $slug
  ][0] {
    ${ARTICLE_DETAIL_FIELDS}
  }
`)

export const PREVIEW_ARTICLE_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[
    _type == "article" &&
    series == $series &&
    slug.current == $slug
  ][0] {
    ${ARTICLE_DETAIL_FIELDS}
  }
`)

/**
 * Strictly published & live slugs for static generation and sitemap.xml.
 * Never returns draft documents or future-scheduled articles.
 */
export const PUBLISHED_ARTICLE_SLUGS_QUERY = defineQuery(/* groq */ `
  *[
    _type == "article" &&
    !(_id in path("drafts.**")) &&
    defined(slug.current) &&
    defined(series) &&
    defined(publishedAt) &&
    dateTime(publishedAt) <= dateTime(now())
  ] | order(publishedAt desc) {
    "slug": slug.current,
    series,
    publishedAt,
    updatedAt
  }
`)

export const PUBLISHED_CATEGORIES_QUERY = defineQuery(/* groq */ `
  *[
    _type == "category" &&
    !(_id in path("drafts.**")) &&
    defined(slug.current) &&
    ($series == "" || !defined(seriesScope) || seriesScope == "all" || seriesScope == $series) &&
    count(*[
      _type == "article" &&
      !(_id in path("drafts.**")) &&
      defined(publishedAt) &&
      dateTime(publishedAt) <= dateTime(now()) &&
      ($series == "" || series == $series) &&
      references(^._id)
    ]) > 0
  ] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    seriesScope
  }
`)
