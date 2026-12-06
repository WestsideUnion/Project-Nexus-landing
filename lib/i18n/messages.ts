import type { SupportedLocale } from "./market-config"

export interface BusinessImpactMessages {
  sectionTag: string
  dataBadge: string
  heading: string
  subheading: string
  countryLabel: string
  regionLabel: string
  tasksCompletedTitle: string
  tasksCompletedSub: string
  hoursRecoveredTitle: string
  hoursRecoveredSub: string
  capacityValueTitle: string
  capacityValueSub: string
  timeReductionTitle: string
  timeReductionSub: string
  comparePricingTitle: string
  afterCostsTitle: string
  afterCostsPublishedSub: string
  afterCostsUnpublishedSub: string
  breakdownTitle: string
  comparisonTitle: string
  comparisonSub: string
  staffCapacityTitle: string
  methodologyToggle: string
}

const EN_COMMON: BusinessImpactMessages = {
  sectionTag: "BUSINESS IMPACT",
  dataBadge: "Illustrative Business Scenario",
  heading: "See What Nexus Could Give Back to Your Business.",
  subheading:
    "From customer inquiries to daily operations, discover how Nexus could help your team recover time and focus on the work that matters.",
  countryLabel: "Country & Currency",
  regionLabel: "Province / State",
  tasksCompletedTitle: "Tasks Completed",
  tasksCompletedSub: "Eligible Nexus-Assisted Workflows",
  hoursRecoveredTitle: "Estimated Staff Hours Recovered",
  hoursRecoveredSub: "Net time saved after staff review",
  capacityValueTitle: "Estimated Labor Capacity Value",
  capacityValueSub: "Fully loaded employer-cost value",
  timeReductionTitle: "Estimated Staff Time Reduction",
  timeReductionSub: "Of manual baseline workflow hours",
  comparePricingTitle: "Compare Potential Capacity Value with Nexus Plan Cost",
  afterCostsTitle: "Capacity Value After Nexus Costs",
  afterCostsPublishedSub: "Less sample monthly subscription",
  afterCostsUnpublishedSub: "Official USD pricing quoted per scope",
  breakdownTitle: "Task & Staff Role Breakdown",
  comparisonTitle: "Before Nexus vs. With Nexus",
  comparisonSub: "Estimated monthly staff hours spent on selected workflows",
  staffCapacityTitle: "Staff Capacity Recovered",
  methodologyToggle: "How these estimates were calculated",
}

export const IMPACT_MESSAGES: Record<SupportedLocale, BusinessImpactMessages> = {
  "en-CA": EN_COMMON,
  "en-US": EN_COMMON,
}

export function getImpactMessages(locale: SupportedLocale): BusinessImpactMessages {
  return IMPACT_MESSAGES[locale] ?? EN_COMMON
}
