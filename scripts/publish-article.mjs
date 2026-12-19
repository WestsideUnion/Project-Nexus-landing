/**
 * Publishes structured Nexus Research Notes JSON articles into a Sanity dataset.
 *
 * Designed as the reusable, structured publishing pipeline for Nexus Insights
 * (compatible with future migration to Supabase CMS).
 *
 * Usage:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=p5u6yfh9 NEXT_PUBLIC_SANITY_DATASET=production \
 *     ./node_modules/.bin/sanity exec scripts/publish-article.mjs --with-user-token -- \
 *     --file content/insights/research-notes/nrn-001.json [--demote-staging-demos]
 */

import fs from "node:fs"
import path from "node:path"
import { getCliClient } from "sanity/cli"

const args = process.argv.slice(2)
const fileIdx = args.indexOf("--file")
const filePath = fileIdx >= 0 ? args[fileIdx + 1] : null
const demoteStagingDemos = args.includes("--demote-staging-demos")

if (!filePath) {
  console.error(
    "Usage: sanity exec scripts/publish-article.mjs --with-user-token -- --file <article.json> [--demote-staging-demos]"
  )
  process.exit(1)
}

const resolvedFile = path.resolve(filePath)
if (!fs.existsSync(resolvedFile)) {
  console.error(`Article JSON not found: ${resolvedFile}`)
  process.exit(1)
}

const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "staging"
const client = getCliClient({ apiVersion: "2026-01-01" }).withConfig({ dataset })

const STAGING_DEMO_ARTICLE_IDS = [
  "staging-demo-article-rn-1",
  "staging-demo-article-rn-2",
  "staging-demo-article-bi-1",
  "staging-demo-article-bi-2",
]

async function uploadImage(relPath) {
  const fullPath = path.resolve(relPath)
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Asset file not found: ${fullPath}`)
  }
  const filename = path.basename(fullPath)
  const ext = path.extname(filename).toLowerCase()
  const contentType =
    ext === ".svg"
      ? "image/svg+xml"
      : ext === ".webp"
        ? "image/webp"
        : ext === ".png"
          ? "image/png"
          : ext === ".jpg" || ext === ".jpeg"
            ? "image/jpeg"
            : undefined

  const asset = await client.assets.upload("image", fs.createReadStream(fullPath), {
    filename,
    contentType,
  })
  return {
    _type: "image",
    asset: {
      _type: "reference",
      _ref: asset._id,
    },
  }
}

async function demoteDemosToDrafts() {
  console.log(`Moving staging demo articles to internal drafts in dataset "${dataset}"...`)
  const docs = []
  for (const id of STAGING_DEMO_ARTICLE_IDS) {
    const pub = await client.getDocument(id)
    if (pub) docs.push(pub)
  }
  if (docs.length === 0) {
    console.log("  - No published staging demo articles found.")
    return
  }

  // First clear mutual relatedArticles references so published docs can be cleanly unpublished
  const clearTx = client.transaction()
  for (const doc of docs) {
    clearTx.patch(doc._id, (p) => p.unset(["relatedArticles"]))
  }
  await clearTx.commit()

  // Then store internal drafts and remove the published documents atomically
  const moveTx = client.transaction()
  for (const doc of docs) {
    const { _id, _rev, _createdAt, _updatedAt, relatedArticles, ...fields } = doc
    moveTx.createOrReplace({
      ...fields,
      _id: `drafts.${_id}`,
      featured: false,
    })
    moveTx.delete(_id)
  }
  await moveTx.commit()
  for (const doc of docs) {
    console.log(
      `  - Moved ${doc._id} -> drafts.${doc._id} (removed from public listings, retained internally)`
    )
  }
}

async function run() {
  const spec = JSON.parse(fs.readFileSync(resolvedFile, "utf8"))
  console.log(
    `Publishing ${spec.articleId || spec.slug} ("${spec.title}") into Sanity dataset "${dataset}"...`
  )

  // 1. Author
  const authorDoc = {
    _id: spec.author.id,
    _type: "author",
    name: spec.author.name,
    slug: { _type: "slug", current: spec.author.slug },
    role: spec.author.role,
  }

  // 2. Categories
  const categoryDocs = (spec.categories || []).map((cat) => ({
    _id: cat.id,
    _type: "category",
    title: cat.title,
    slug: { _type: "slug", current: cat.slug },
    description: cat.description,
    seriesScope: cat.seriesScope || spec.series,
  }))

  // 3. References
  const referenceDocs = (spec.references || []).map((ref) => ({
    _id: ref.id,
    _type: "researchReference",
    title: ref.title,
    authorsOrOrganization: ref.authorsOrOrganization,
    publishedDate: ref.publishedDate,
    publicationStatus: ref.publicationStatus,
    citationDetails: ref.citationDetails,
    url: ref.url,
    doi: ref.doi,
    arxivId: ref.arxivId,
    arxivUrl: ref.arxivUrl,
    pdfUrl: ref.pdfUrl,
    notes: ref.notes,
  }))

  // 4. Upload cover image
  let coverImage
  if (spec.coverImage?.assetPath) {
    const uploaded = await uploadImage(spec.coverImage.assetPath)
    coverImage = {
      ...uploaded,
      alt: spec.coverImage.alt,
      caption: spec.coverImage.caption,
      credit: spec.coverImage.credit,
    }
    console.log(`  - Uploaded cover image: ${spec.coverImage.assetPath} -> ${uploaded.asset._ref}`)
  }

  // 5. Hydrate body nodes (uploading any figureDiagram image assets)
  const hydratedBody = []
  for (const node of spec.body || []) {
    if (node._type === "figureDiagram" && node.assetPath) {
      let uploaded
      try {
        uploaded = await uploadImage(node.assetPath)
        console.log(`  - Uploaded figure diagram: ${node.assetPath} -> ${uploaded.asset._ref}`)
      } catch (err) {
        if (!node.fallbackAssetPath) throw err
        console.warn(`  - SVG upload fallback triggered for ${node.assetPath}: ${err.message}`)
        uploaded = await uploadImage(node.fallbackAssetPath)
        console.log(`  - Uploaded PNG fallback: ${node.fallbackAssetPath} -> ${uploaded.asset._ref}`)
      }
      const { assetPath, fallbackAssetPath, ...rest } = node
      hydratedBody.push({
        ...rest,
        image: uploaded,
      })
    } else {
      hydratedBody.push(node)
    }
  }

  // 6. Build article document
  const articleDocId = `article-${(spec.articleId || spec.slug).toLowerCase()}`
  const articleDoc = {
    _id: articleDocId,
    _type: "article",
    articleId: spec.articleId,
    title: spec.title,
    subtitle: spec.subtitle,
    slug: { _type: "slug", current: spec.slug },
    series: spec.series,
    excerpt: spec.excerpt,
    abstract: spec.abstract,
    evidenceBasis: spec.evidenceBasis,
    evaluationScopeNote: spec.evaluationScopeNote,
    researchHighlights: spec.researchHighlights,
    coverImage,
    author: { _type: "reference", _ref: spec.author.id },
    publishedAt: spec.publishedAt,
    ...(spec.updatedAt ? { updatedAt: spec.updatedAt } : {}),
    readingTimeMinutes: spec.readingTimeMinutes,
    categories: (spec.categories || []).map((cat, idx) => ({
      _type: "reference",
      _ref: cat.id,
      _key: `cat-${idx + 1}`,
    })),
    tags: spec.tags,
    featured: Boolean(spec.featured),
    language: spec.language || "en-CA",
    showAuthorBio: Boolean(spec.showAuthorBio),
    references: (spec.references || []).map((ref, idx) => ({
      _type: "reference",
      _ref: ref.id,
      _key: `ref-${idx + 1}`,
    })),
    body: hydratedBody,
    seo: {
      metaTitle: spec.seo?.metaTitle,
      metaDescription: spec.seo?.metaDescription,
      canonicalUrl: spec.seo?.canonicalUrl,
    },
    editorialWorkflow: {
      workflowStage:
        spec.status === "scheduled"
          ? "founder-approved"
          : "ready-for-distribution",
      origin: "human-editor",
      targetPublishDate: spec.publishedAt ? spec.publishedAt.slice(0, 10) : undefined,
      approvedBy: "Jacky Ho",
      approvedAt: spec.approvedAt || new Date().toISOString(),
    },
  }

  const tx = client.transaction()
  tx.createOrReplace(authorDoc)
  for (const doc of categoryDocs) tx.createOrReplace(doc)
  for (const doc of referenceDocs) tx.createOrReplace(doc)
  tx.createOrReplace(articleDoc)
  tx.delete(`drafts.${articleDocId}`)
  await tx.commit()

  console.log(
    `Published "${articleDoc.title}" (${articleDocId}) to dataset "${dataset}" at /insights/${spec.series}/${spec.slug}`
  )

  if (demoteStagingDemos && dataset !== "production") {
    await demoteDemosToDrafts()
  }
}

run().catch((err) => {
  console.error("[Publish Error]", err)
  process.exit(1)
})
