/**
 * Draft-Only Migration Tool for Approved Nexus Insights Articles.
 *
 * Security & Editorial Rules:
 * - Dry-run by default: pass `--apply` to write to Sanity.
 * - Strictly creates DRAFTS ONLY (`drafts.migrated-*`) with
 *   `editorialWorkflow.workflowStage = "in-review"` and `origin = "migrated-draft"`.
 * - NEVER auto-publishes migrated articles — founder approval & manual Publish
 *   in Sanity Studio are always required.
 * - Preserves original titles, authors, publication dates, technical references,
 *   body text, approved cover images, canonical URLs, and outputs legacy redirects.
 *
 * Usage:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=p5u6yfh9 NEXT_PUBLIC_SANITY_DATASET=staging \
 *     ./node_modules/.bin/sanity exec scripts/migrate-approved-articles.mjs --with-user-token -- \
 *     --manifest path/to/approved-articles.json [--apply]
 */

import fs from "node:fs"
import path from "node:path"
import { getCliClient } from "sanity/cli"

const args = process.argv.slice(2)
const apply = args.includes("--apply")
const manifestIdx = args.indexOf("--manifest")
const manifestPath = manifestIdx >= 0 ? args[manifestIdx + 1] : null

if (!manifestPath) {
  console.error(
    "Usage: sanity exec scripts/migrate-approved-articles.mjs --with-user-token -- --manifest <file.json> [--apply]"
  )
  process.exit(1)
}

const resolvedManifest = path.resolve(manifestPath)
if (!fs.existsSync(resolvedManifest)) {
  console.error(`Manifest file not found: ${resolvedManifest}`)
  process.exit(1)
}

const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "staging"
const client = getCliClient({ apiVersion: "2026-01-01" }).withConfig({ dataset })

const raw = JSON.parse(fs.readFileSync(resolvedManifest, "utf8"))
const items = Array.isArray(raw.articles) ? raw.articles : []

if (items.length === 0) {
  console.log("No articles found in manifest. Nothing to migrate.")
  process.exit(0)
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96)
}

async function run() {
  console.log(
    `[Migration] Dataset: "${dataset}" | Mode: ${apply ? "APPLY (DRAFTS ONLY)" : "DRY RUN"} | Articles: ${items.length}`
  )

  const redirects = []

  for (const [idx, item] of items.entries()) {
    if (!item.title || !item.series || !["research-notes", "business-insights"].includes(item.series)) {
      throw new Error(`Article #${idx + 1} missing valid title or series ("research-notes" | "business-insights").`)
    }

    const slug = item.slug ? slugify(item.slug) : slugify(item.title)
    const draftId = `drafts.migrated-${item.series}-${slug}`
    const targetPath = `/insights/${item.series}/${slug}`

    if (item.legacyPath && item.legacyPath !== targetPath) {
      redirects.push({
        source: item.legacyPath,
        destination: targetPath,
        permanent: true,
      })
    }

    console.log(`- [${item.series}] "${item.title}" -> ${draftId} (target route: ${targetPath})`)

    if (!apply) continue

    let coverImage
    if (item.coverImagePath) {
      const fullImg = path.resolve(path.dirname(resolvedManifest), item.coverImagePath)
      if (!fs.existsSync(fullImg)) {
        throw new Error(`Cover image not found for "${item.title}": ${fullImg}`)
      }
      const asset = await client.assets.upload("image", fs.createReadStream(fullImg), {
        filename: path.basename(fullImg),
      })
      coverImage = {
        _type: "image",
        asset: { _type: "reference", _ref: asset._id },
        alt: item.coverImageAlt || item.title,
        caption: item.coverImageCaption,
        credit: item.coverImageCredit,
      }
    }

    const authorSlug = slugify(item.author?.name || "nexus-research")
    const authorId = `author-${authorSlug}`
    await client.createIfNotExists({
      _id: authorId,
      _type: "author",
      name: item.author?.name || "Nexus Research",
      slug: { _type: "slug", current: authorSlug },
      role: item.author?.role || "Nexus Research Editorial",
      bio: item.author?.bio,
    })

    const referenceRefs = []
    if (Array.isArray(item.references)) {
      for (const [rIdx, ref] of item.references.entries()) {
        const refId = `ref-migrated-${slug}-${rIdx + 1}`
        await client.createOrReplace({
          _id: refId,
          _type: "researchReference",
          title: ref.title,
          authorsOrOrganization: ref.authorsOrOrganization || "External Source",
          publishedDate: ref.publishedDate,
          url: ref.url,
          doi: ref.doi,
          publicationStatus: ref.publicationStatus || "peer-reviewed",
          citationDetails: ref.citationDetails,
          notes: ref.notes,
        })
        referenceRefs.push({ _type: "reference", _ref: refId, _key: `ref-${rIdx}` })
      }
    }

    const paragraphs = Array.isArray(item.paragraphs)
      ? item.paragraphs
      : String(item.bodyText || "")
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean)
          .map((text) => ({ style: "normal", text }))

    const draftDoc = {
      _id: draftId,
      _type: "article",
      title: item.title,
      series: item.series,
      slug: { _type: "slug", current: slug },
      excerpt: item.excerpt,
      abstract: item.abstract,
      evidenceBasis: item.evidenceBasis,
      coverImage,
      author: { _type: "reference", _ref: authorId },
      publishedAt: item.publishedAt || new Date().toISOString(),
      updatedAt: item.updatedAt,
      tags: item.tags,
      featured: false,
      references: referenceRefs.length > 0 ? referenceRefs : undefined,
      seo: {
        metaTitle: item.seo?.metaTitle,
        metaDescription: item.seo?.metaDescription,
        canonicalUrl: item.canonicalUrl,
      },
      body: paragraphs.map((p, pIdx) => ({
        _type: "block",
        _key: `mig-blk-${pIdx}`,
        style: p.style || "normal",
        markDefs: [],
        children: [{ _type: "span", _key: `mig-span-${pIdx}`, text: p.text, marks: [] }],
      })),
      editorialWorkflow: {
        workflowStage: "in-review",
        origin: "migrated-draft",
        reviewNotes:
          "Migrated as draft only. Verify formatting, references, and canonical URL before Founder Approval.",
      },
    }

    await client.createOrReplace(draftDoc)
  }

  if (redirects.length > 0) {
    console.log("\nSuggested next.config.mjs redirects() entries:")
    console.log(JSON.stringify(redirects, null, 2))
  }

  console.log(
    apply
      ? "\nMigration complete (all items created as DRAFTS ONLY — review and publish in Sanity Studio)."
      : "\nDry run complete. Re-run with --apply to create drafts in Sanity."
  )
}

run().catch((err) => {
  console.error("[Migration Error]", err)
  process.exit(1)
})
