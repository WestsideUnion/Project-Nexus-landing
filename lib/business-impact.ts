/**
 * ============================================================================
 * NEXUS BUSINESS IMPACT DATA MODEL & CALCULATION ENGINE
 *
 * Designed for dual use:
 * 1. Public Homepage Hero ("Illustrative Demo Data" across 3 industry scenarios)
 * 2. Future Authenticated Customer Dashboard ("Your Business Impact This Month")
 *    — swap `DEMO_INDUSTRY_SCENARIOS` with server-authenticated tenant records.
 *
 * CRITICAL NOTICE:
 * Public scenarios below contain purely hypothetical demonstration figures,
 * not verified Nexus customer results, guaranteed savings, or realized ROI.
 * ============================================================================
 */

export type ImpactMeasurementSource =
  | "illustrative-demo"
  | "verified-telemetry"
  | "hybrid-estimate"

export type MeasurementConfidence =
  | "illustrative"
  | "high"
  | "medium"
  | "estimated"

export type DemoIndustryId = "restaurant" | "retail" | "professional"

export interface ImpactWorkflowCategory {
  id: string
  label: string
  /** Only eligible completed business tasks; excludes mere AI messages or failed steps. */
  eligibleCompletedTasks: number
  /** Validated manual handling baseline in minutes per task. */
  validatedManualBaselineMinutes: number
  /** Actual staff review, correction, and exception-handling time in minutes per task. */
  actualHumanHandlingMinutes: number
}

export interface HistoricalComparisonData {
  beforeNexusHours: number
  withNexusHours: number
  periodLabel: string
}

export interface FinancialBenefitCategories {
  /** Value of staff working hours potentially freed for other activities. */
  estimatedLaborCapacityValue: number
  /** Documented reductions in actual expenditure (null when not tracked/verified). */
  realizedCashSavings: number | null
  /** Revenue linked to qualifying business outcomes with sufficient evidence (null when unverified). */
  verifiedAdditionalRevenue: number | null
  /** Estimated labor capacity value minus known Nexus subscription & operating costs. */
  estimatedValueAfterNexusCosts: number
}

export interface BusinessImpactDataset {
  tenantId: string
  industryId?: DemoIndustryId
  industryLabel: string
  reportingPeriod: string
  source: ImpactMeasurementSource
  confidence: MeasurementConfidence
  hourlyLaborCostCad: number
  nexusSubscriptionCostCad: number
  otherKnownNexusCostsCad: number
  categories: ImpactWorkflowCategory[]
  outcomeSummary: string
  historicalComparison?: HistoricalComparisonData
}

export interface CalculatedCategoryImpact extends ImpactWorkflowCategory {
  netMinutesRecoveredPerTask: number
  recoveredHours: number
}

export interface CalculatedBusinessImpact {
  totalCompletedTasks: number
  totalRecoveredHours: number
  hourlyLaborCostCad: number
  nexusSubscriptionCostCad: number
  otherKnownNexusCostsCad: number
  totalNexusCostsCad: number
  financials: FinancialBenefitCategories
  categories: CalculatedCategoryImpact[]
  maxCategoryHours: number
}

/**
 * Computes business impact metrics from unrounded underlying values.
 * Negative per-task time savings are clamped to 0 so unsupported negative
 * deltas are never silently counted as positive value.
 */
export function calculateBusinessImpact(
  dataset: BusinessImpactDataset
): CalculatedBusinessImpact {
  const categories: CalculatedCategoryImpact[] = dataset.categories.map((cat) => {
    const eligibleTasks = Math.max(0, cat.eligibleCompletedTasks)
    const rawNetMinutes =
      cat.validatedManualBaselineMinutes - cat.actualHumanHandlingMinutes
    const netMinutesRecoveredPerTask = Math.max(0, rawNetMinutes)
    const recoveredHours = (eligibleTasks * netMinutesRecoveredPerTask) / 60

    return {
      ...cat,
      eligibleCompletedTasks: eligibleTasks,
      netMinutesRecoveredPerTask,
      recoveredHours,
    }
  })

  const totalCompletedTasks = categories.reduce(
    (sum, c) => sum + c.eligibleCompletedTasks,
    0
  )
  const totalRecoveredHours = categories.reduce(
    (sum, c) => sum + c.recoveredHours,
    0
  )

  const estimatedLaborCapacityValue =
    totalRecoveredHours * Math.max(0, dataset.hourlyLaborCostCad)
  const totalNexusCostsCad =
    Math.max(0, dataset.nexusSubscriptionCostCad) +
    Math.max(0, dataset.otherKnownNexusCostsCad)
  const estimatedValueAfterNexusCosts =
    estimatedLaborCapacityValue - totalNexusCostsCad

  const maxCategoryHours = categories.reduce(
    (max, c) => Math.max(max, c.recoveredHours),
    0
  )

  return {
    totalCompletedTasks,
    totalRecoveredHours,
    hourlyLaborCostCad: dataset.hourlyLaborCostCad,
    nexusSubscriptionCostCad: dataset.nexusSubscriptionCostCad,
    otherKnownNexusCostsCad: dataset.otherKnownNexusCostsCad,
    totalNexusCostsCad,
    financials: {
      estimatedLaborCapacityValue,
      realizedCashSavings: null,
      verifiedAdditionalRevenue: null,
      estimatedValueAfterNexusCosts,
    },
    categories,
    maxCategoryHours,
  }
}

export function formatCadWhole(amount: number): string {
  const rounded = Math.round(amount)
  const abs = Math.abs(rounded).toLocaleString("en-CA")
  return rounded < 0 ? `-CAD $${abs}` : `CAD $${abs}`
}

export function formatHours(hours: number): string {
  return `${hours.toFixed(1)} Hours`
}

export const DEMO_INDUSTRY_SCENARIOS: BusinessImpactDataset[] = [
  {
    tenantId: "demo-restaurant-hospitality",
    industryId: "restaurant",
    industryLabel: "Restaurant & Hospitality",
    reportingPeriod: "Your Monthly Business Impact",
    source: "illustrative-demo",
    confidence: "illustrative",
    hourlyLaborCostCad: 25,
    nexusSubscriptionCostCad: 99,
    otherKnownNexusCostsCad: 0,
    categories: [
      {
        id: "customer-inquiries",
        label: "Customer Inquiries",
        eligibleCompletedTasks: 180,
        validatedManualBaselineMinutes: 5.5,
        actualHumanHandlingMinutes: 1.5,
      },
      {
        id: "customer-follow-ups",
        label: "Customer Follow-Ups",
        eligibleCompletedTasks: 90,
        validatedManualBaselineMinutes: 4.0,
        actualHumanHandlingMinutes: 1.0,
      },
    ],
    outcomeSummary:
      "Nexus helps organize incoming requests and follow-ups, reducing repetitive administration so your team can focus on guests.",
    historicalComparison: {
      beforeNexusHours: 21.0,
      withNexusHours: 4.5,
      periodLabel: "Monthly Admin Hours",
    },
  },
  {
    tenantId: "demo-retail-repair",
    industryId: "retail",
    industryLabel: "Retail & Repair",
    reportingPeriod: "Your Monthly Business Impact",
    source: "illustrative-demo",
    confidence: "illustrative",
    hourlyLaborCostCad: 25,
    nexusSubscriptionCostCad: 99,
    otherKnownNexusCostsCad: 0,
    categories: [
      {
        id: "repair-status-inquiries",
        label: "Repair Status Inquiries",
        eligibleCompletedTasks: 140,
        validatedManualBaselineMinutes: 5.5,
        actualHumanHandlingMinutes: 1.5,
      },
      {
        id: "customer-updates",
        label: "Customer Updates",
        eligibleCompletedTasks: 95,
        validatedManualBaselineMinutes: 4.0,
        actualHumanHandlingMinutes: 1.0,
      },
      {
        id: "quote-follow-ups",
        label: "Quote Follow-Ups",
        eligibleCompletedTasks: 55,
        validatedManualBaselineMinutes: 5.0,
        actualHumanHandlingMinutes: 1.5,
      },
    ],
    outcomeSummary:
      "Nexus helps keep customers informed and repair-related communication organized, giving staff more time for service.",
    historicalComparison: {
      beforeNexusHours: 24.0,
      withNexusHours: 6.7,
      periodLabel: "Monthly Admin Hours",
    },
  },
  {
    tenantId: "demo-professional-services",
    industryId: "professional",
    industryLabel: "Professional Services",
    reportingPeriod: "Your Monthly Business Impact",
    source: "illustrative-demo",
    confidence: "illustrative",
    hourlyLaborCostCad: 28,
    nexusSubscriptionCostCad: 99,
    otherKnownNexusCostsCad: 0,
    categories: [
      {
        id: "client-intake",
        label: "Client Intake",
        eligibleCompletedTasks: 85,
        validatedManualBaselineMinutes: 7.0,
        actualHumanHandlingMinutes: 2.0,
      },
      {
        id: "appointment-coordination",
        label: "Appointment Coordination",
        eligibleCompletedTasks: 110,
        validatedManualBaselineMinutes: 4.5,
        actualHumanHandlingMinutes: 1.0,
      },
      {
        id: "admin-follow-ups",
        label: "Administrative Follow-Ups",
        eligibleCompletedTasks: 75,
        validatedManualBaselineMinutes: 4.5,
        actualHumanHandlingMinutes: 1.0,
      },
    ],
    outcomeSummary:
      "Nexus helps organize repetitive administrative workflows and keeps important follow-ups visible to the right people.",
    historicalComparison: {
      beforeNexusHours: 23.5,
      withNexusHours: 5.6,
      periodLabel: "Monthly Admin Hours",
    },
  },
]
