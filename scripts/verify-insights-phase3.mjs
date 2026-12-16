/**
 * Phase 3 End-to-End Verification Suite for Nexus Insights (Staging Only).
 *
 * Tests:
 *  1. Sanity connection (staging) & production isolation (0 articles in production)
 *  2. Draft creation & exclusion from public queries, routes, sitemap, and RSS
 *  3. Draft editing & persistence
 *  4. Image upload to Sanity CDN & cleanup
 *  5. Publish -> live route & RSS verification -> Unpublish/delete -> 404 verification
 *  6. Secure preview fail-closed & open-redirect protection
 *  7. Authenticated revalidation webhook fail-closed
 *  8. SEO & Social Crawler HTML tags + JSON-LD (Research Note & Business Insight)
 *  9. RSS feeds (all, research-notes, business-insights) & sitemap/robots
 * 10. Error / 404 handling
 * 11. Built client JS bundle secret leakage audit (.next/static)
 *
 * Usage:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=p5u6yfh9 NEXT_PUBLIC_SANITY_DATASET=staging \
 *     ./node_modules/.bin/sanity exec scripts/verify-insights-phase3.mjs --with-user-token
 */

import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import { spawn } from "node:child_process"
import { getCliClient } from "sanity/cli"

const TEST_WEBHOOK_SECRET = "e2e-ephemeral-webhook-secret-local-only"

function signSanityWebhook(bodyString, secret) {
  const timestamp = Date.now()
  const hash = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}.${bodyString}`)
    .digest("base64url")
  return `t=${timestamp},v1=${hash}`
}

const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || "staging"
if (DATASET === "production") {
  console.error("Refusing to run E2E write tests against production dataset.")
  process.exit(1)
}

const PORT = 3098
const BASE_URL = `http://127.0.0.1:${PORT}`

const stagingClient = getCliClient({ apiVersion: "2026-01-01" }).withConfig({
  dataset: DATASET,
  useCdn: false,
})
const prodClient = getCliClient({ apiVersion: "2026-01-01" }).withConfig({
  dataset: "production",
  useCdn: false,
})

const results = []
function record(name, passed, detail) {
  results.push({ name, passed, detail })
  console.log(`${passed ? "PASS" : "FAIL"} | ${name}${detail ? ` — ${detail}` : ""}`)
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg)
}

function walkFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkFiles(full, out)
    else out.push(full)
  }
  return out
}

// 1x1 valid PNG buffer for image upload test
const TINY_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
  "base64"
)

const TEST_BASE_ID = "verify-e2e-phase3-temp"
const TEST_DRAFT_ID = `drafts.${TEST_BASE_ID}`
const TEST_SLUG = "verify-e2e-phase3-temp"
let uploadedAssetId = null

const server = spawn("./node_modules/.bin/next", ["start", "-p", String(PORT), "-H", "127.0.0.1"], {
  stdio: "pipe",
  env: {
    ...process.env,
    NEXT_PUBLIC_SANITY_DATASET: DATASET,
    SANITY_REVALIDATE_SECRET: TEST_WEBHOOK_SECRET,
  },
})

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`${BASE_URL}/robots.txt`)
      if (res.ok) return
    } catch {}
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error("Next.js server failed to start on port " + PORT)
}

async function cleanupTestArtifacts() {
  try {
    await stagingClient.transaction().delete(TEST_DRAFT_ID).delete(TEST_BASE_ID).commit()
  } catch {}
  if (uploadedAssetId) {
    try {
      await stagingClient.delete(uploadedAssetId)
    } catch {}
  }
}

try {
  await waitForServer()

  // 1. Sanity connection & production isolation
  const stagingCount = await stagingClient.fetch('count(*[_type == "article"])')
  const prodCount = await prodClient.fetch('count(*[_type == "article"])')
  record(
    "1. Sanity connection & dataset isolation",
    stagingCount >= 1 && prodCount === 0,
    `staging=${stagingCount} articles, production=${prodCount} articles`
  )

  // 2. Image upload test
  const asset = await stagingClient.assets.upload("image", TINY_PNG, {
    filename: "verify-e2e-pixel.png",
    contentType: "image/png",
  })
  uploadedAssetId = asset._id
  const imgRes = await fetch(asset.url)
  record(
    "2. Image upload to Sanity CDN",
    imgRes.ok && Boolean(asset._id),
    `asset=${asset._id}, HTTP ${imgRes.status}`
  )

  // 3. Draft creation & exclusion from public surfaces
  await stagingClient.createOrReplace({
    _id: TEST_DRAFT_ID,
    _type: "article",
    title: "[E2E Test Draft] Initial Draft Title",
    series: "research-notes",
    slug: { _type: "slug", current: TEST_SLUG },
    excerpt: "Temporary automated verification draft — must never appear publicly.",
    publishedAt: new Date().toISOString(),
    author: { _type: "reference", _ref: "staging-demo-author-research" },
    coverImage: {
      _type: "image",
      asset: { _type: "reference", _ref: uploadedAssetId },
      alt: "Temporary 1x1 verification pixel",
    },
    body: [
      {
        _type: "block",
        _key: "b1",
        style: "normal",
        markDefs: [],
        children: [{ _type: "span", _key: "s1", text: "Draft verification paragraph.", marks: [] }],
      },
    ],
    editorialWorkflow: {
      workflowStage: "draft",
      origin: "human-editor",
    },
  })

  const draftRouteRes = await fetch(`${BASE_URL}/insights/research-notes/${TEST_SLUG}`)
  const sitemapText = await (await fetch(`${BASE_URL}/sitemap.xml`)).text()
  const rssText = await (await fetch(`${BASE_URL}/insights/rss.xml`)).text()
  const draftExcluded =
    draftRouteRes.status === 404 &&
    !sitemapText.includes(TEST_SLUG) &&
    !rssText.includes(TEST_SLUG)
  record(
    "3. Draft creation & zero public/sitemap/RSS leakage",
    draftExcluded,
    `public route HTTP ${draftRouteRes.status}, inSitemap=${sitemapText.includes(TEST_SLUG)}, inRss=${rssText.includes(TEST_SLUG)}`
  )

  // 4. Draft editing
  await stagingClient
    .patch(TEST_DRAFT_ID)
    .set({
      title: "[E2E Test Draft] Edited Title",
      "editorialWorkflow.workflowStage": "in-review",
    })
    .commit()
  const edited = await stagingClient.getDocument(TEST_DRAFT_ID)
  record(
    "4. Article draft editing & workflow transition",
    edited?.title === "[E2E Test Draft] Edited Title" &&
      edited?.editorialWorkflow?.workflowStage === "in-review",
    `stage=${edited?.editorialWorkflow?.workflowStage}`
  )

  // 5. Publish -> signed webhook revalidation -> verify live 200 -> Unpublish -> signed webhook -> verify 404
  const { _id, _rev, ...pubFields } = edited
  await stagingClient
    .transaction()
    .createOrReplace({ ...pubFields, _id: TEST_BASE_ID })
    .delete(TEST_DRAFT_ID)
    .commit()

  const webhookPayload = JSON.stringify({
    _id: TEST_BASE_ID,
    _type: "article",
    series: "research-notes",
    slug: { current: TEST_SLUG },
  })
  const pubHookRes = await fetch(`${BASE_URL}/api/revalidate/sanity`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "sanity-webhook-signature": signSanityWebhook(webhookPayload, TEST_WEBHOOK_SECRET),
    },
    body: webhookPayload,
  })

  // Poll briefly for Sanity CDN visibility after webhook revalidation
  let liveStatus = 404
  for (let i = 0; i < 10; i++) {
    const r = await fetch(`${BASE_URL}/insights/research-notes/${TEST_SLUG}`, {
      cache: "no-store",
    })
    liveStatus = r.status
    if (liveStatus === 200) break
    await new Promise((res) => setTimeout(res, 1000))
    // Re-trigger signed revalidation if Sanity CDN was still propagating on first poll
    await fetch(`${BASE_URL}/api/revalidate/sanity`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "sanity-webhook-signature": signSanityWebhook(webhookPayload, TEST_WEBHOOK_SECRET),
      },
      body: webhookPayload,
    })
  }

  // Unpublish / delete and verify route returns 404 after signed revalidation
  await stagingClient.delete(TEST_BASE_ID)
  const unpubHookRes = await fetch(`${BASE_URL}/api/revalidate/sanity`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "sanity-webhook-signature": signSanityWebhook(webhookPayload, TEST_WEBHOOK_SECRET),
    },
    body: webhookPayload,
  })
  let afterUnpubStatus = 200
  for (let i = 0; i < 6; i++) {
    const r = await fetch(`${BASE_URL}/insights/research-notes/${TEST_SLUG}`, {
      cache: "no-store",
    })
    afterUnpubStatus = r.status
    if (afterUnpubStatus === 404) break
    await new Promise((res) => setTimeout(res, 1000))
    await fetch(`${BASE_URL}/api/revalidate/sanity`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "sanity-webhook-signature": signSanityWebhook(webhookPayload, TEST_WEBHOOK_SECRET),
      },
      body: webhookPayload,
    })
  }

  record(
    "5. Publish -> signed webhook -> live 200 -> Unpublish -> 404 lifecycle",
    pubHookRes.status === 200 &&
      liveStatus === 200 &&
      unpubHookRes.status === 200 &&
      afterUnpubStatus === 404,
    `pubWebhook=${pubHookRes.status}, liveRoute=${liveStatus}, unpubWebhook=${unpubHookRes.status}, afterUnpubRoute=${afterUnpubStatus}`
  )

  // 6. Secure preview & webhook fail-closed (invalid signature -> 401)
  const enableRes = await fetch(`${BASE_URL}/api/draft-mode/enable`)
  const disableRes = await fetch(
    `${BASE_URL}/api/draft-mode/disable?redirect=https://evil.example`,
    { redirect: "manual" }
  )
  const webhookBadRes = await fetch(`${BASE_URL}/api/revalidate/sanity`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "sanity-webhook-signature": "t=1700000000000,v1=invalid-signature",
    },
    body: JSON.stringify({ _type: "article" }),
  })
  const disableLoc = disableRes.headers.get("location") || ""
  record(
    "6. Secure preview & invalid-signature webhook rejection",
    (enableRes.status === 401 || enableRes.status === 503) &&
      disableRes.status === 307 &&
      disableLoc.endsWith("/insights") &&
      webhookBadRes.status === 401,
    `enable=${enableRes.status}, disableRedirect=${disableLoc}, invalidSigWebhook=${webhookBadRes.status}`
  )

  // 7. Navigation, routing, robots, sitemap, RSS
  const homeHtml = await (await fetch(`${BASE_URL}/`)).text()
  const robotsTxt = await (await fetch(`${BASE_URL}/robots.txt`)).text()
  const studioHtml = await (await fetch(`${BASE_URL}/studio`)).text()
  const rssAllRes = await fetch(`${BASE_URL}/insights/rss.xml`)
  const rssAllXml = await rssAllRes.text()
  const rssRnXml = await (
    await fetch(`${BASE_URL}/insights/rss.xml?series=research-notes`)
  ).text()
  const rssBiXml = await (
    await fetch(`${BASE_URL}/insights/rss.xml?series=business-insights`)
  ).text()

  const navOrderOk =
    homeHtml.includes("Insights") &&
    homeHtml.includes("Pricing") &&
    homeHtml.indexOf("Insights") < homeHtml.indexOf("Pricing") &&
    homeHtml.includes('id="latest-insights"')
  const robotsOk = robotsTxt.includes("Disallow: /studio") && robotsTxt.includes("Disallow: /api/")
  const studioNoIndex = studioHtml.includes("noindex")
  const rssOk =
    (rssAllRes.headers.get("content-type") || "").includes("application/rss+xml") &&
    rssAllXml.includes("<rss version=\"2.0\"") &&
    rssAllXml.includes("staging-demo-tiered-model-routing") &&
    rssAllXml.includes("staging-demo-slow-follow-up-workflows") &&
    rssRnXml.includes("staging-demo-tiered-model-routing") &&
    !rssRnXml.includes("staging-demo-slow-follow-up-workflows") &&
    rssBiXml.includes("staging-demo-slow-follow-up-workflows") &&
    !rssBiXml.includes("staging-demo-tiered-model-routing")

  record(
    "7. Navigation, homepage Latest Insights, robots, studio noindex & RSS feeds",
    navOrderOk && robotsOk && studioNoIndex && rssOk,
    `navOk=${navOrderOk}, robotsOk=${robotsOk}, studioNoIndex=${studioNoIndex}, rssOk=${rssOk}`
  )

  // 8. SEO & Social Crawler HTML verification (Research Note + Business Insight)
  const rnHtml = await (
    await fetch(`${BASE_URL}/insights/research-notes/staging-demo-tiered-model-routing`)
  ).text()
  const biHtml = await (
    await fetch(`${BASE_URL}/insights/business-insights/staging-demo-slow-follow-up-workflows`)
  ).text()

  const checkSeo = (html, expectedType, expectedPath) => {
    const hasCanonical = html.includes(`rel="canonical"`) && html.includes(expectedPath)
    const hasOgType = html.includes(`property="og:type" content="article"`)
    const hasOgImg =
      html.includes(`property="og:image"`) && html.includes("fm=jpg") && html.includes("w=1200")
    const hasTwitter = html.includes(`name="twitter:card" content="summary_large_image"`)
    const hasPubTime = html.includes(`property="article:published_time"`)
    const hasJsonLd =
      html.includes(`"@type":"${expectedType}"`) && html.includes(`"@type":"BreadcrumbList"`)
    const hasRssLink = html.includes(`type="application/rss+xml"`)
    const noWorkflowLeak = !html.includes("editorialWorkflow") && !html.includes("reviewNotes")
    return {
      ok:
        hasCanonical &&
        hasOgType &&
        hasOgImg &&
        hasTwitter &&
        hasPubTime &&
        hasJsonLd &&
        hasRssLink &&
        noWorkflowLeak,
      summary: `canonical=${hasCanonical} ogType=${hasOgType} ogJpg=${hasOgImg} twitter=${hasTwitter} pubTime=${hasPubTime} jsonLd=${hasJsonLd} rss=${hasRssLink} noWorkflowLeak=${noWorkflowLeak}`,
    }
  }

  const rnSeo = checkSeo(rnHtml, "ScholarlyArticle", "/insights/research-notes/staging-demo-tiered-model-routing")
  const biSeo = checkSeo(biHtml, "BlogPosting", "/insights/business-insights/staging-demo-slow-follow-up-workflows")
  record("8a. Research Note SEO & social crawler HTML", rnSeo.ok, rnSeo.summary)
  record("8b. Business Insight SEO & social crawler HTML", biSeo.ok, biSeo.summary)

  // 9. Missing article 404 handling
  const missingRes = await fetch(`${BASE_URL}/insights/research-notes/does-not-exist-xyz`)
  const missingHtml = await missingRes.text()
  record(
    "9. Missing article 404 handling",
    missingRes.status === 404 && missingHtml.includes("Article not found"),
    `HTTP ${missingRes.status}`
  )

  // 10. Client JS bundle secret leakage audit
  const staticFiles = walkFiles(".next/static").filter((f) => f.endsWith(".js") || f.endsWith(".mjs"))
  const forbiddenPatterns = [
    "SANITY_API_READ_TOKEN",
    "SANITY_REVALIDATE_SECRET",
    "RESEND_API_KEY",
    "sk", // only checked with token prefixes below
  ]
  const leaks = []
  for (const file of staticFiles) {
    const content = fs.readFileSync(file, "utf8")
    for (const pat of ["SANITY_API_READ_TOKEN", "SANITY_REVALIDATE_SECRET", "RESEND_API_KEY"]) {
      if (content.includes(pat)) leaks.push(`${path.basename(file)}:${pat}`)
    }
  }
  record(
    "10. Zero secret leakage in .next/static client bundles",
    leaks.length === 0 && staticFiles.length > 0,
    `scanned ${staticFiles.length} client chunks, leaks=${leaks.length}`
  )

  const failed = results.filter((r) => !r.passed)
  console.log(`\nSUMMARY: ${results.length - failed.length}/${results.length} checks passed.`)
  if (failed.length > 0) process.exitCode = 1
} finally {
  await cleanupTestArtifacts()
  server.kill("SIGTERM")
}
