"use client"

import { visionTool } from "@sanity/vision"
import { defineConfig } from "sanity"
import { defineLocations, presentationTool } from "sanity/presentation"
import { structureTool } from "sanity/structure"
import { apiVersion, dataset, projectId, studioUrl } from "./sanity/env"
import { schema } from "./sanity/schemaTypes"
import { structure } from "./sanity/structure"

export default defineConfig({
  name: "nexus-insights",
  title: "Nexus Insights Editorial Studio",
  basePath: studioUrl,
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool({ structure }),
    presentationTool({
      previewUrl: {
        preview: "/insights",
        previewMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
      resolve: {
        locations: {
          article: defineLocations({
            select: {
              title: "title",
              slug: "slug.current",
              series: "series",
            },
            resolve: (doc) => {
              const locations: Array<{ title: string; href: string }> = [
                { title: "All Insights", href: "/insights" },
              ]
              if (doc?.series === "research-notes") {
                locations.unshift({
                  title: "Nexus Research Notes",
                  href: "/insights/research-notes",
                })
                if (doc.slug) {
                  locations.unshift({
                    title: doc.title || "Draft Research Note",
                    href: `/insights/research-notes/${doc.slug}`,
                  })
                }
              } else if (doc?.series === "business-insights") {
                locations.unshift({
                  title: "Nexus Business Insights",
                  href: "/insights/business-insights",
                })
                if (doc.slug) {
                  locations.unshift({
                    title: doc.title || "Draft Business Insight",
                    href: `/insights/business-insights/${doc.slug}`,
                  })
                }
              }
              return { locations }
            },
          }),
        },
      },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
})
