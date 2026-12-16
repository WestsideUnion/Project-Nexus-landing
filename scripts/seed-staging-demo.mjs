/**
 * Seeds or cleans up clearly labeled layout-testing demo documents in the
 * Sanity `staging` dataset ONLY.
 *
 * Usage (uses authenticated Sanity CLI session — no write token in .env.local):
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=p5u6yfh9 NEXT_PUBLIC_SANITY_DATASET=staging \
 *     ./node_modules/.bin/sanity exec scripts/seed-staging-demo.mjs --with-user-token
 *
 * Cleanup:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=p5u6yfh9 NEXT_PUBLIC_SANITY_DATASET=staging \
 *     ./node_modules/.bin/sanity exec scripts/seed-staging-demo.mjs --with-user-token -- --cleanup
 */

import fs from "node:fs"
import path from "node:path"
import { getCliClient } from "sanity/cli"

const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || "staging"
if (DATASET === "production") {
  console.error("Refusing to seed demo content into the production dataset.")
  process.exit(1)
}

const ASSET_DIR =
  process.env.DEMO_ASSET_DIR ||
  "/Users/nfscars001/.gemini/antigravity/brain/24bebe8a-91e4-4acc-ba28-99742d9ba18a/scratch/demo-assets"

const client = getCliClient({ apiVersion: "2026-01-01" }).withConfig({
  dataset: DATASET,
})

const DEMO_DOC_IDS = [
  "staging-demo-author-research",
  "staging-demo-author-business",
  "staging-demo-cat-systems",
  "staging-demo-cat-evaluation",
  "staging-demo-cat-operations",
  "staging-demo-cat-governance",
  "staging-demo-ref-1",
  "staging-demo-ref-2",
  "staging-demo-ref-3",
  "staging-demo-article-rn-1",
  "staging-demo-article-rn-2",
  "staging-demo-article-bi-1",
  "staging-demo-article-bi-2",
]

async function cleanup() {
  console.log(`Cleaning up staging demo documents in dataset "${DATASET}"...`)
  const tx = client.transaction()
  for (const id of DEMO_DOC_IDS) {
    tx.delete(id)
    tx.delete(`drafts.${id}`)
  }
  await tx.commit()
  console.log("Cleanup complete.")
}

async function uploadImageIfPresent(filename) {
  const fullPath = path.join(ASSET_DIR, filename)
  if (!fs.existsSync(fullPath)) {
    console.warn(`Asset not found (skipping): ${fullPath}`)
    return null
  }
  const stream = fs.createReadStream(fullPath)
  const asset = await client.assets.upload("image", stream, { filename })
  return {
    _type: "image",
    asset: {
      _type: "reference",
      _ref: asset._id,
    },
  }
}

function textBlock(key, style, text) {
  return {
    _type: "block",
    _key: key,
    style,
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: `${key}-span`,
        text,
        marks: [],
      },
    ],
  }
}

async function seed() {
  console.log(`Seeding clearly labeled layout-test demo content into dataset "${DATASET}"...`)

  const [
    routingCover,
    routingDiagram,
    isolationCover,
    workflowCover,
    governanceCover,
  ] = await Promise.all([
    uploadImageIfPresent("research-routing-cover.jpg"),
    uploadImageIfPresent("research-routing-diagram.jpg"),
    uploadImageIfPresent("research-isolation-cover.jpg"),
    uploadImageIfPresent("business-workflow-cover.jpg"),
    uploadImageIfPresent("business-governance-cover.jpg"),
  ])

  const docs = [
    // Authors (clearly labeled editorial desk personas for staging layout review)
    {
      _id: "staging-demo-author-research",
      _type: "author",
      name: "Nexus Systems Editorial Desk",
      slug: { _type: "slug", current: "nexus-systems-editorial-desk" },
      role: "Applied AI Systems & Evaluation (Staging Demo)",
      bio: "Staging demo author profile used to test the Nexus Research Notes byline, biography module, and outbound professional link layout.",
      links: [
        {
          _key: "lnk-web",
          platform: "website",
          label: "Nexus Research",
          url: "https://www.nexus-research.tech",
        },
        {
          _key: "lnk-gh",
          platform: "github",
          label: "GitHub",
          url: "https://github.com/WestsideUnion",
        },
      ],
    },
    {
      _id: "staging-demo-author-business",
      _type: "author",
      name: "Nexus Operations Editorial Desk",
      slug: { _type: "slug", current: "nexus-operations-editorial-desk" },
      role: "Business Operations & Workflow Strategy (Staging Demo)",
      bio: "Staging demo author profile used to preview the Nexus Business Insights magazine byline, author profile card, and archive attribution.",
      links: [
        {
          _key: "lnk-web-b",
          platform: "website",
          label: "Nexus Research",
          url: "https://www.nexus-research.tech",
        },
      ],
    },

    // Categories
    {
      _id: "staging-demo-cat-systems",
      _type: "category",
      title: "Model Orchestration",
      slug: { _type: "slug", current: "model-orchestration" },
      description: "Routing architectures, latency budgets, and multi-model systems.",
      seriesScope: "research-notes",
    },
    {
      _id: "staging-demo-cat-evaluation",
      _type: "category",
      title: "Evaluation & Safety",
      slug: { _type: "slug", current: "evaluation-safety" },
      description: "Benchmark design, boundary isolation, and reliability methodology.",
      seriesScope: "research-notes",
    },
    {
      _id: "staging-demo-cat-operations",
      _type: "category",
      title: "Customer Operations",
      slug: { _type: "slug", current: "customer-operations" },
      description: "Response workflows, booking follow-ups, and service consistency.",
      seriesScope: "business-insights",
    },
    {
      _id: "staging-demo-cat-governance",
      _type: "category",
      title: "Team Governance",
      slug: { _type: "slug", current: "team-governance" },
      description: "Role permissions, human approvals, and multi-location oversight.",
      seriesScope: "business-insights",
    },

    // References (real canonical foundational standards/papers, explicitly marked)
    {
      _id: "staging-demo-ref-1",
      _type: "researchReference",
      title: "Artificial Intelligence Risk Management Framework (AI RMF 1.0)",
      authorsOrOrganization: "National Institute of Standards and Technology (NIST)",
      publishedDate: "2023-01",
      url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
      doi: "10.6028/NIST.AI.100-1",
      publicationStatus: "technical-standard",
      citationDetails: "NIST AI 100-1, U.S. Department of Commerce",
      notes: "Staging demo citation verifying DOI, status pill, and reference list typography.",
    },
    {
      _id: "staging-demo-ref-2",
      _type: "researchReference",
      title: "FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance",
      authorsOrOrganization: "Lingjiao Chen, Matei Zaharia, James Zou",
      publishedDate: "2023-05",
      url: "https://arxiv.org/abs/2305.05176",
      doi: "10.48550/arXiv.2305.05176",
      publicationStatus: "preprint",
      citationDetails: "arXiv:2305.05176 [cs.LG]",
      notes: "Staging demo citation testing academic preprint metadata formatting.",
    },
    {
      _id: "staging-demo-ref-3",
      _type: "researchReference",
      title: "Human-in-the-Loop Operational Controls for Automated Messaging",
      authorsOrOrganization: "Nexus Editorial Layout Specimen Reference",
      publishedDate: "2026-01",
      url: "https://www.nexus-research.tech/how-it-works",
      publicationStatus: "working-paper",
      citationDetails: "Staging Demo Reference Entry",
      notes: "Illustrative staging entry verifying optional references rendering on Business Insights.",
    },

    // ── RESEARCH NOTE 1 (Featured) ───────────────────────────────────────────
    {
      _id: "staging-demo-article-rn-1",
      _type: "article",
      title: "[Staging Demo] Evaluating Tiered Local-and-Remote Model Routing Under Latency Budgets",
      slug: { _type: "slug", current: "staging-demo-tiered-model-routing" },
      series: "research-notes",
      featured: true,
      evidenceBasis: "lab-benchmark",
      publishedAt: "2026-12-12T14:00:00Z",
      updatedAt: "2026-12-14T16:30:00Z",
      excerpt:
        "Layout test specimen demonstrating the Nexus Research Notes journal template: abstract, sticky table of contents, evidence vs. interpretation splits, numbered figures, benchmark tables, code blocks, and structured citations.",
      abstract:
        "LAYOUT TEST SPECIMEN — NOT PUBLISHED RESEARCH. This staging document exercises the full Nexus Research Notes layout using illustrative, non-production benchmark structure. It demonstrates how an executive research summary, evaluation scope badges, numbered architectural diagrams, and explicit evidence-versus-interpretation separations work together for technical readers.",
      researchHighlights: [
        "Illustrative layout specimen only: demonstrates how 3–4 crisp quantitative takeaways render above the technical body.",
        "Explicitly distinguishes synthetic lab benchmark measurements from production field deployments.",
        "Exercises sticky desktop table of contents navigation, tabular data alignment, and numbered figure captions.",
      ],
      coverImage: routingCover
        ? {
            ...routingCover,
            alt: "Minimalist studio illustration of frosted optical prisms and aluminum channels representing tiered routing paths",
            caption: "Staging layout specimen cover visual for Nexus Research Notes.",
            credit: "Nexus Insights Staging Demo Asset",
          }
        : undefined,
      author: { _type: "reference", _ref: "staging-demo-author-research" },
      categories: [
        { _type: "reference", _ref: "staging-demo-cat-systems", _key: "cat-sys-1" },
        { _type: "reference", _ref: "staging-demo-cat-evaluation", _key: "cat-ev-1" },
      ],
      tags: ["staging-demo", "model-routing", "latency-budgets", "evaluation"],
      references: [
        { _type: "reference", _ref: "staging-demo-ref-2", _key: "ref-rn-2" },
        { _type: "reference", _ref: "staging-demo-ref-1", _key: "ref-rn-1" },
      ],
      body: [
        {
          _type: "technicalCallout",
          _key: "callout-demo-notice",
          variant: "warning",
          title: "Staging Layout Specimen Notice",
          body: "All figures, timings, and architectural scenarios in this staging document are clearly labeled illustrative demo data created strictly to review typography, layout rhythm, and component behavior before publishing real research.",
        },
        textBlock("h2-context", "h2", "Technical Context"),
        textBlock(
          "p-ctx-1",
          "normal",
          "Hybrid business assistants routinely encounter two contrasting workload classes within the same conversation: routine structured lookups (hours, appointment checks, confirmation routing) and open-ended multi-step reasoning tasks. Routing every request to the largest remote reasoning model increases tail latency and operating cost without improving accuracy on deterministic intents."
        ),
        textBlock(
          "p-ctx-2",
          "normal",
          "In a contemporary research note, clear typographic pacing allows engineers to scan motivation quickly before digging into experimental controls, routing predicates, and failure modes."
        ),
        textBlock("h2-method", "h2", "Problem Formulation and Evaluation Methodology"),
        textBlock(
          "p-meth-1",
          "normal",
          "To preview how methodology sections read at a 68-character measure, this section pairs a concise architectural diagram with an explicit decision policy snippet. Each figure carries a deterministic figure number, concise title, and structured caption."
        ),
        ...(routingDiagram
          ? [
              {
                _type: "figureDiagram",
                _key: "fig-routing-arch",
                label: "Figure 1",
                title: "Illustrative Three-Tier Request Triage and Verification Pipeline",
                image: routingDiagram,
                alt: "Minimalist three-tier architectural schematic showing a central policy decision node routing between local and remote tiers",
                caption:
                  "Staging layout diagram demonstrating numbered figure framing, subtle chrome, and caption hierarchy inside the Research Notes reading column.",
                source: "Staging Demo Schematic",
              },
            ]
          : []),
        textBlock("h3-policy", "h3", "Deterministic Confidence Gate"),
        {
          _type: "codeBlock",
          _key: "code-router-sample",
          filename: "routing-policy.specimen.ts",
          language: "typescript",
          code: `export type ExecutionTier = "local-compact" | "remote-reasoning" | "human-approval"\n\nexport function selectExecutionTier(intentConfidence: number, mutatesExternalState: boolean): ExecutionTier {\n  if (mutatesExternalState) return "human-approval"\n  if (intentConfidence >= 0.88) return "local-compact"\n  return "remote-reasoning"\n}`,
          caption: "Illustrative TypeScript snippet verifying dark code frame, monospace readability, and copy button.",
        },
        textBlock("h2-findings", "h2", "Reported Metrics and Evidence Boundary"),
        textBlock(
          "p-find-1",
          "normal",
          "Research Notes require strict tabular alignment (`tabular-nums`) for quantitative reporting and an explicit separation between observed benchmark data and engineering interpretation."
        ),
        {
          _type: "editorialTable",
          _key: "table-demo-bench",
          caption: "Table 1 — Illustrative Synthetic Lab Harness Structure (Staging Layout Data Only)",
          headers: ["Workload Class", "Routing Target", "p50 Latency (Demo)", "p95 Latency (Demo)", "Verification Gate"],
          rows: [
            {
              _key: "r1",
              cells: ["Hours & FAQ Lookup", "Local Compact Tier", "140 ms", "230 ms", "Schema Check"],
            },
            {
              _key: "r2",
              cells: ["Multi-Step Schedule Conflict", "Remote Reasoning Tier", "920 ms", "1,480 ms", "Constraint Verifier"],
            },
            {
              _key: "r3",
              cells: ["Customer Quote / Refund", "Draft + Approval Queue", "880 ms", "1,340 ms", "1-Tap Owner Approval"],
            },
          ],
          footnote:
            "Illustrative layout placeholder metrics only — not measured production benchmarks.",
        },
        {
          _type: "evidenceSplit",
          _key: "split-ev-1",
          title: "Separating Lab Measurements from Operational Claims",
          basis: "lab-benchmark",
          evidenceHeading: "Observed Lab Evidence (Demo)",
          evidence:
            "In a controlled synthetic replay harness, separating deterministic lookups from multi-step planning isolates tail-latency spikes to the reasoning tier while preserving deterministic schema compliance.",
          interpretationHeading: "Engineering Interpretation",
          interpretation:
            "Real-world deployments introduce noisy audio transcripts, third-party API timeouts, and domain-specific ambiguity. Lab throughput gains should therefore be treated as upper bounds until verified in field shadow runs.",
        },
        textBlock("h2-limitations", "h2", "Limitations and Open Questions"),
        textBlock(
          "p-lim-1",
          "normal",
          "Confidence calibration drifts when businesses introduce seasonal services, unfamiliar local phrasing, or multilingual customer messages. Ongoing work must evaluate calibration decay over multi-month operational windows rather than single-week synthetic benchmarks."
        ),
      ],
    },

    // ── RESEARCH NOTE 2 ──────────────────────────────────────────────────────
    {
      _id: "staging-demo-article-rn-2",
      _type: "article",
      title: "[Staging Demo] Context Boundary Isolation Between Public Content and Tenant Knowledge",
      slug: { _type: "slug", current: "staging-demo-context-boundary-isolation" },
      series: "research-notes",
      featured: false,
      evidenceBasis: "simulation",
      publishedAt: "2026-12-08T15:00:00Z",
      excerpt:
        "Layout test specimen showing an alternative, compact Research Note structure without an abstract box—demonstrating flexible editorial composition and related-article linking.",
      coverImage: isolationCover
        ? {
            ...isolationCover,
            alt: "Frosted glass architectural partitions arranged in distinct separated compartments",
            caption: "Staging layout specimen visual representing isolated knowledge planes.",
            credit: "Nexus Insights Staging Demo Asset",
          }
        : undefined,
      author: { _type: "reference", _ref: "staging-demo-author-research" },
      categories: [
        { _type: "reference", _ref: "staging-demo-cat-evaluation", _key: "cat-ev-2" },
      ],
      tags: ["staging-demo", "security-boundaries", "architecture"],
      references: [
        { _type: "reference", _ref: "staging-demo-ref-1", _key: "ref-rn2-1" },
      ],
      body: [
        {
          _type: "technicalCallout",
          _key: "callout-rn2-demo",
          variant: "methodology",
          title: "Staging Layout Specimen (Alternative Structure)",
          body: "This second Research Note intentionally omits the optional Abstract and Research Highlights modules to confirm the template adapts gracefully when an article uses a lighter architectural essay format.",
        },
        textBlock("h2-rn2-1", "h2", "Architectural Separation Principles"),
        textBlock(
          "p-rn2-1",
          "normal",
          "Public editorial content and private operational tenant memory serve fundamentally different threat models. Keeping editorial publishing infrastructure physically and credential-wise decoupled from customer workspaces eliminates entire classes of accidental cross-tenant leakage."
        ),
        textBlock("h2-rn2-2", "h2", "Verification Controls"),
        textBlock(
          "p-rn2-2",
          "normal",
          "Build-time module boundaries, tokenless public read clients, and signed preview endpoints enforce strict least-privilege separation across both staging and production environments."
        ),
      ],
    },

    // ── BUSINESS INSIGHT 1 ───────────────────────────────────────────────────
    {
      _id: "staging-demo-article-bi-1",
      _type: "article",
      title: "[Staging Demo] Why Slow Follow-Ups Quietly Cost Local Service Businesses More Than Ad Spend",
      slug: { _type: "slug", current: "staging-demo-slow-follow-up-workflows" },
      series: "business-insights",
      featured: false,
      publishedAt: "2026-12-14T13:00:00Z",
      excerpt:
        "Layout test specimen showcasing the Nexus Business Insights magazine template: expressive typography, wide editorial photography, pull quotes, simple metric strips, before-and-after workflow comparisons, and actionable operator takeaways.",
      coverImage: workflowCover
        ? {
            ...workflowCover,
            alt: "Sunlit modern independent business office desk with laptop, notebook, and coffee cup",
            caption: "Staging layout specimen photograph for Nexus Business Insights.",
            credit: "Nexus Insights Staging Demo Asset",
          }
        : undefined,
      author: { _type: "reference", _ref: "staging-demo-author-business" },
      categories: [
        { _type: "reference", _ref: "staging-demo-cat-operations", _key: "cat-ops-1" },
      ],
      tags: ["staging-demo", "customer-response", "operations"],
      keyTakeaways: [
        "Staging demo takeaway: Audit how long an inquiry waits during peak service hours before spending more on customer acquisition.",
        "Staging demo takeaway: Standardize immediate acknowledgement messages while keeping pricing quotes and sensitive replies under owner approval.",
        "Staging demo takeaway: Track missed calls, unreturned messages, and booking confirmations in one daily summary instead of scattered inboxes.",
      ],
      contextualSolution: {
        title: "See how Nexus organizes daily inquiries with 1-tap owner approval",
        description:
          "Nexus connects to your existing phone, messaging, and calendar tools so routine follow-ups stay moving while sensitive customer decisions wait for your review.",
        href: "/how-it-works",
        ctaLabel: "See How Nexus Works",
      },
      references: [
        { _type: "reference", _ref: "staging-demo-ref-3", _key: "ref-bi-1" },
      ],
      body: [
        {
          _type: "technicalCallout",
          _key: "callout-bi-demo",
          variant: "note",
          title: "Staging Layout Specimen Notice",
          body: "This article uses clearly labeled illustrative copy to preview the Nexus Business Insights magazine layout. It is not a published customer case study or financial claim.",
        },
        textBlock("h2-bi-problem", "h2", "The Everyday Bottleneck Behind Busy Front Desks"),
        textBlock(
          "p-bi-1",
          "normal",
          "Most independent businesses do not lose customers because of poor service. They lose them in the quiet twenty-minute gaps when the team is busy serving someone in person and a new call, text, or booking inquiry goes unanswered."
        ),
        textBlock(
          "p-bi-2",
          "normal",
          "By the time an owner sits down at 8:30 p.m. to return messages, half of those prospects have already booked the first business that replied clearly."
        ),
        {
          _type: "metricSummary",
          _key: "metrics-bi-demo",
          caption: "Illustrative Operational Framing (Staging Layout Specimen Only)",
          items: [
            {
              _key: "m1",
              label: "Peak-Hour Inquiries",
              value: "3–5 channels",
              context: "Phone, SMS, WhatsApp, web form, email",
            },
            {
              _key: "m2",
              label: "Evening Catch-Up",
              value: "45–90 min",
              context: "Typical manual message triage window (illustrative)",
            },
            {
              _key: "m3",
              label: "Approval Control",
              value: "1-tap review",
              context: "Owner approves quotes & sensitive replies first",
            },
          ],
          methodologyNote:
            "Illustrative layout framing for staging review only — not a statistical survey or guaranteed business outcome.",
        },
        textBlock("h2-bi-why", "h2", "Why Consistency Matters More Than Complex Automation"),
        textBlock(
          "p-bi-3",
          "normal",
          "Business owners are rightly skeptical of rigid chatbots that sound robotic or make unauthorized promises. The practical goal is not removing human judgment—it is removing the repetitive copy-pasting and late-night admin work that wears teams down."
        ),
        {
          _type: "pullQuote",
          _key: "pq-bi-1",
          quote:
            "Good operational software should feel like a calm front-desk coordinator: quick to acknowledge every customer, clear on the facts, and disciplined about asking before making commitments.",
          attribution: "Staging Demo Pull Quote",
          roleOrSource: "Nexus Business Insights Layout Specimen",
        },
        textBlock("h2-bi-workflow", "h2", "What a Structured Inquiry Workflow Looks Like"),
        textBlock(
          "p-bi-4",
          "normal",
          "A practical improvement usually starts with one high-friction loop—such as missed-call follow-up or appointment reminders—rather than overhauling every tool at once."
        ),
        {
          _type: "workflowComparison",
          _key: "wf-bi-1",
          title: "Illustrative Comparison: Handling a Missed Inquiry During Peak Hours",
          beforeLabel: "Before: Scattered Manual Follow-Up",
          beforeSteps: [
            "Customer calls during peak hours and reaches voicemail without a quick reply.",
            "Staff jot notes on paper or separate phones between appointments.",
            "Owner reviews missed calls and texts manually after closing time.",
            "Prospect has often already contacted a second provider.",
          ],
          afterLabel: "After: Structured Assisted Workflow",
          afterSteps: [
            "Missed inquiry receives a polite, on-brand acknowledgement within moments.",
            "Basic context (service needed, preferred time) is organized automatically.",
            "Suggested reply or quote pauses in an approval queue for 1-tap owner sign-off.",
            "Confirmed booking and reminder sync cleanly with the existing calendar.",
          ],
          outcomeNote:
            "Illustrative workflow model for staging layout review; actual configuration depends on each business's approved tools and policies.",
        },
      ],
    },

    // ── BUSINESS INSIGHT 2 ───────────────────────────────────────────────────
    {
      _id: "staging-demo-article-bi-2",
      _type: "article",
      title: "[Staging Demo] Designing Practical AI Permissions Across Multi-Location Teams",
      slug: { _type: "slug", current: "staging-demo-multi-location-permissions" },
      series: "business-insights",
      featured: false,
      publishedAt: "2026-12-10T11:00:00Z",
      excerpt:
        "Layout test specimen demonstrating the Business Insights archive grid, category filtering, and related-reading cross-links for multi-location governance topics.",
      coverImage: governanceCover
        ? {
            ...governanceCover,
            alt: "Bright sunlit conference table with folders and laptop in a modern office workspace",
            caption: "Staging layout specimen photograph for governance editorial testing.",
            credit: "Nexus Insights Staging Demo Asset",
          }
        : undefined,
      author: { _type: "reference", _ref: "staging-demo-author-business" },
      categories: [
        { _type: "reference", _ref: "staging-demo-cat-governance", _key: "cat-gov-1" },
      ],
      tags: ["staging-demo", "permissions", "multi-location"],
      keyTakeaways: [
        "Staging demo takeaway: Define clear boundaries between what frontline staff can trigger and what requires manager sign-off.",
        "Staging demo takeaway: Separate location-specific schedules from company-wide financial summaries.",
      ],
      contextualSolution: {
        title: "Explore Role-Based Team Access & Permissions",
        description:
          "See how Nexus Edge and Enterprise support customizable employee roles and approval controls.",
        href: "/team-access",
        ctaLabel: "View Team Access",
      },
      body: [
        {
          _type: "technicalCallout",
          _key: "callout-bi2-demo",
          variant: "note",
          title: "Staging Layout Specimen Notice",
          body: "Illustrative staging entry created to populate the Business Insights archive, homepage Latest Insights strip, and Related Reading cards.",
        },
        textBlock("h2-bi2-1", "h2", "Balancing Speed With Clear Accountability"),
        textBlock(
          "p-bi2-1",
          "normal",
          "As soon as a business expands beyond one location, informal verbal handoffs break down. Clear role-based permissions let store managers handle day-to-day scheduling while keeping brand-wide pricing and customer refund policies under leadership oversight."
        ),
        textBlock("h2-bi2-2", "h2", "Starting With Three Simple Access Tiers"),
        textBlock(
          "p-bi2-2",
          "normal",
          "Most growing teams benefit from distinguishing owner oversight, location management, and frontline request intake before introducing more complex approval matrices."
        ),
      ],
    },
  ]

  // Create/replace core documents first
  const tx = client.transaction()
  for (const doc of docs) {
    tx.createOrReplace(doc)
  }
  await tx.commit()

  // Wire up relatedArticles cross-links within each series
  await client
    .transaction()
    .patch("staging-demo-article-rn-1", (p) =>
      p.set({
        relatedArticles: [
          { _type: "reference", _ref: "staging-demo-article-rn-2", _key: "rel-rn-2" },
        ],
      })
    )
    .patch("staging-demo-article-rn-2", (p) =>
      p.set({
        relatedArticles: [
          { _type: "reference", _ref: "staging-demo-article-rn-1", _key: "rel-rn-1" },
        ],
      })
    )
    .patch("staging-demo-article-bi-1", (p) =>
      p.set({
        relatedArticles: [
          { _type: "reference", _ref: "staging-demo-article-bi-2", _key: "rel-bi-2" },
        ],
      })
    )
    .patch("staging-demo-article-bi-2", (p) =>
      p.set({
        relatedArticles: [
          { _type: "reference", _ref: "staging-demo-article-bi-1", _key: "rel-bi-1" },
        ],
      })
    )
    .commit()

  console.log(`Seeded ${docs.length} clearly labeled staging demo documents into "${DATASET}".`)
}

const isCleanup = process.argv.includes("--cleanup")
;(isCleanup ? cleanup() : seed()).catch((err) => {
  console.error(err)
  process.exit(1)
})
