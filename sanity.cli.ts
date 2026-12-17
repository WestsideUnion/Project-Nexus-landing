import { defineCliConfig } from "sanity/cli"

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "p5u6yfh9"
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production"

export default defineCliConfig({
  api: { projectId, dataset },
})
