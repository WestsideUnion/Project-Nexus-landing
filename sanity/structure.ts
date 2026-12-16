import type { StructureResolver } from "sanity/structure"

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Nexus Insights Editorial")
    .items([
      // ── Editorial Workflow Pipeline (Free-Tier Compatible) ─────────────────
      S.listItem()
        .title("Editorial Pipeline")
        .child(
          S.list()
            .title("Editorial Pipeline")
            .items([
              S.listItem()
                .title("1. Drafts & Writing")
                .schemaType("article")
                .child(
                  S.documentList()
                    .title("Drafts & Writing")
                    .schemaType("article")
                    .filter(
                      '_type == "article" && (!defined(editorialWorkflow.workflowStage) || editorialWorkflow.workflowStage == "draft")'
                    )
                    .defaultOrdering([{ field: "_updatedAt", direction: "desc" }])
                ),
              S.listItem()
                .title("2. Ready for Review")
                .schemaType("article")
                .child(
                  S.documentList()
                    .title("Ready for Review")
                    .schemaType("article")
                    .filter(
                      '_type == "article" && editorialWorkflow.workflowStage == "in-review"'
                    )
                    .defaultOrdering([{ field: "_updatedAt", direction: "desc" }])
                ),
              S.listItem()
                .title("3. Founder Approved (Ready to Publish)")
                .schemaType("article")
                .child(
                  S.documentList()
                    .title("Founder Approved")
                    .schemaType("article")
                    .filter(
                      '_type == "article" && editorialWorkflow.workflowStage == "founder-approved"'
                    )
                    .defaultOrdering([{ field: "_updatedAt", direction: "desc" }])
                ),
              S.listItem()
                .title("4. Published & Distribution")
                .schemaType("article")
                .child(
                  S.documentList()
                    .title("Published & Distribution")
                    .schemaType("article")
                    .filter(
                      '_type == "article" && !(_id in path("drafts.**"))'
                    )
                    .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
                ),
            ])
        ),
      S.divider(),

      // ── Publications ───────────────────────────────────────────────────────
      S.listItem()
        .title("All Articles")
        .schemaType("article")
        .child(
          S.documentTypeList("article")
            .title("All Articles")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
        ),
      S.listItem()
        .title("Nexus Research Notes (Weekly)")
        .schemaType("article")
        .child(
          S.documentList()
            .title("Nexus Research Notes")
            .schemaType("article")
            .filter('_type == "article" && series == "research-notes"')
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
        ),
      S.listItem()
        .title("Nexus Business Insights (Biweekly)")
        .schemaType("article")
        .child(
          S.documentList()
            .title("Nexus Business Insights")
            .schemaType("article")
            .filter('_type == "article" && series == "business-insights"')
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
        ),
      S.divider(),

      // ── Supporting Editorial Entities ──────────────────────────────────────
      S.documentTypeListItem("author").title("Authors"),
      S.documentTypeListItem("category").title("Categories"),
      S.documentTypeListItem("researchReference").title("Research References"),
    ])
