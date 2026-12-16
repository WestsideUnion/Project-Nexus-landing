import type { StructureResolver } from "sanity/structure"

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Nexus Insights Editorial")
    .items([
      S.listItem()
        .title("All Articles")
        .schemaType("article")
        .child(
          S.documentTypeList("article")
            .title("All Articles")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
        ),
      S.listItem()
        .title("Nexus Research Notes")
        .schemaType("article")
        .child(
          S.documentList()
            .title("Nexus Research Notes")
            .schemaType("article")
            .filter('_type == "article" && series == "research-notes"')
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
        ),
      S.listItem()
        .title("Nexus Business Insights")
        .schemaType("article")
        .child(
          S.documentList()
            .title("Nexus Business Insights")
            .schemaType("article")
            .filter('_type == "article" && series == "business-insights"')
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
        ),
      S.divider(),
      S.documentTypeListItem("author").title("Authors"),
      S.documentTypeListItem("category").title("Categories"),
      S.documentTypeListItem("researchReference").title("Research References"),
    ])
