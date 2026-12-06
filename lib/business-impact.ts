/**
 * ============================================================================
 * NEXUS BUSINESS IMPACT DATA MODEL & FULLY LOADED LABOR COST ENGINE (V2.4)
 *
 * Supports two calculation modes:
 * 1. Simple Mode (Public Homepage):
 *    Base Hourly Wage + Configurable Hypothetical Employer Cost Allowance (%)
 * 2. Detailed Mode (Future Authenticated Customer Dashboard):
 *    Position-specific employer cost components (CPP/CPP2, EI, vacation pay,
 *    statutory holidays, WSIB/workers' comp, EHT, benefits, overhead) with
 *    double-count prevention and province/effective-date metadata.
 *
 * CRITICAL NOTICE:
 * Public scenarios below contain purely hypothetical demonstration figures,
 * not verified Nexus customer results, guaranteed savings, or realized ROI.
 * Recovered labor capacity is NOT automatically payroll savings or profit.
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

export interface SimpleLaborCostConfig {
  mode: "simple"
  /** Base hourly wage or salary-equivalent hourly rate in CAD. */
  baseHourlyWageCad: number
  /** Explicitly hypothetical employer cost allowance percentage (e.g. 20 = 20%). */
  employerCostAllowancePct: number
}

export interface DetailedEmployerCostComponents {
  /** Employer CPP and CPP2 contributions per hour, where applicable. */
  employerCppHourly?: number
  /** Employer Employment Insurance premiums per hour. */
  employerEiHourly?: number
  /** Vacation pay & paid leave cost per hour, if not already in base rate. */
  vacationPayHourly?: number
  /** Statutory holiday cost per hour, if applicable & not already counted. */
  statutoryHolidayHourly?: number
  /** WSIB or provincial workers' compensation premiums per hour. */
  workersCompHourly?: number
  /** Employer Health Tax per hour, where applicable. */
  employerHealthTaxHourly?: number
  /** Employer-funded health, dental, retirement, and other benefits per hour. */
  benefitsHourly?: number
  /** Optional separately identified employment overhead per hour. */
  overheadHourly?: number
}

export interface DetailedLaborIncludedFlags {
  vacationIncludedInBase?: boolean
  statutoryHolidayIncludedInBase?: boolean
  benefitsIncludedInBase?: boolean
  payrollContribIncludedInBase?: boolean
}

export interface DetailedLaborCostConfig {
  mode: "detailed"
  provinceCode?: string
  effectiveDate?: string
  baseHourlyWageCad: number
  /**
   * Optional explicitly configured fully loaded hourly cost from an authorized
   * owner/admin. Used directly when statutory auto-calculation is not active.
   */
  explicitFullyLoadedHourlyCostCad?: number
  components?: DetailedEmployerCostComponents
  includedFlags?: DetailedLaborIncludedFlags
}

export type StaffLaborCostConfig =
  | SimpleLaborCostConfig
  | DetailedLaborCostConfig

export interface StaffPosition {
  id: string
  roleTitle: string
  laborCost: StaffLaborCostConfig
}

export interface RoleTaskAllocation {
  positionId: string
  /** Manual baseline handling time in minutes per task for this role. */
  manualBaselineMinutesPerTask: number
  /** Actual human handling and review time with Nexus in minutes per task. */
  actualHumanHandlingMinutesPerTask: number
}

export interface ImpactWorkflowCategory {
  id: string
  label: string
  /** Eligible completed business tasks (counted once; never double-counted across roles). */
  eligibleCompletedTasks: number
  roleAllocations: RoleTaskAllocation[]
}

export interface HistoricalComparisonData {
  beforeNexusHours: number
  withNexusHours: number
  periodLabel: string
}

export interface FinancialBenefitCategories {
  /** Employer-cost value of staff time potentially freed for other work. */
  estimatedRecoveredLaborCapacityValue: number
  /** Actual documented reduction in payroll expenditure (null when unverified). */
  realizedPayrollSavings: number | null
  /** Incremental revenue supported by verifiable customer records (null when unverified). */
  additionalRevenue: number | null
  /** Estimated recovered labor capacity value minus known Nexus costs (not realized profit). */
  estimatedValueAfterNexusCosts: number
  /** Calculated only from verified non-overlapping financial benefits less Nexus/implementation costs. */
  estimatedNetFinancialBenefit: number | null
}

export interface BusinessImpactDataset {
  tenantId: string
  industryId?: DemoIndustryId
  industryLabel: string
  reportingPeriod: string
  source: ImpactMeasurementSource
  confidence: MeasurementConfidence
  staffPositions: StaffPosition[]
  nexusSubscriptionCostCad: number
  otherKnownNexusCostsCad: number
  implementationCostCad?: number
  categories: ImpactWorkflowCategory[]
  outcomeSummary: string
  historicalComparison?: HistoricalComparisonData
  realizedPayrollSavingsCad?: number | null
  verifiedAdditionalRevenueCad?: number | null
}

export interface CalculatedPositionRate {
  positionId: string
  roleTitle: string
  mode: "simple" | "detailed"
  baseHourlyWageCad: number
  additionalEmployerCostPerHourCad: number
  fullyLoadedHourlyCostCad: number
  employerAllowancePct?: number
}

export interface CalculatedPositionImpact extends CalculatedPositionRate {
  recoveredHours: number
  recoveredLaborCapacityValueCad: number
}

export interface CalculatedCategoryImpact {
  id: string
  label: string
  eligibleCompletedTasks: number
  recoveredHours: number
  recoveredLaborCapacityValueCad: number
}

export interface CalculatedBusinessImpact {
  totalCompletedTasks: number
  totalRecoveredHours: number
  weightedBaseHourlyWageCad: number
  weightedAdditionalEmployerCostCad: number
  weightedFullyLoadedHourlyCostCad: number
  nexusSubscriptionCostCad: number
  otherKnownNexusCostsCad: number
  totalNexusCostsCad: number
  positions: CalculatedPositionImpact[]
  categories: CalculatedCategoryImpact[]
  maxCategoryHours: number
  financials: FinancialBenefitCategories
}

/**
 * Computes fully loaded hourly employer labor cost for a staff position.
 * Prevents double-counting components already included in the base rate,
 * and never treats employee income tax withholding as an employer cost.
 */
export function resolveFullyLoadedHourlyCost(
  position: StaffPosition
): CalculatedPositionRate {
  const { laborCost } = position
  const base = Math.max(0, laborCost.baseHourlyWageCad)

  if (laborCost.mode === "simple") {
    const pct = Math.max(0, laborCost.employerCostAllowancePct)
    const additional = base * (pct / 100)
    return {
      positionId: position.id,
      roleTitle: position.roleTitle,
      mode: "simple",
      baseHourlyWageCad: base,
      additionalEmployerCostPerHourCad: additional,
      fullyLoadedHourlyCostCad: base + additional,
      employerAllowancePct: pct,
    }
  }

  // Detailed mode: honor explicit authorized fully loaded cost if supplied
  if (
    typeof laborCost.explicitFullyLoadedHourlyCostCad === "number" &&
    laborCost.explicitFullyLoadedHourlyCostCad >= base
  ) {
    const fullyLoaded = laborCost.explicitFullyLoadedHourlyCostCad
    return {
      positionId: position.id,
      roleTitle: position.roleTitle,
      mode: "detailed",
      baseHourlyWageCad: base,
      additionalEmployerCostPerHourCad: fullyLoaded - base,
      fullyLoadedHourlyCostCad: fullyLoaded,
    }
  }

  const c = laborCost.components ?? {}
  const flags = laborCost.includedFlags ?? {}

  const cpp = flags.payrollContribIncludedInBase ? 0 : Math.max(0, c.employerCppHourly ?? 0)
  const ei = flags.payrollContribIncludedInBase ? 0 : Math.max(0, c.employerEiHourly ?? 0)
  const vac = flags.vacationIncludedInBase ? 0 : Math.max(0, c.vacationPayHourly ?? 0)
  const stat = flags.statutoryHolidayIncludedInBase ? 0 : Math.max(0, c.statutoryHolidayHourly ?? 0)
  const wsib = Math.max(0, c.workersCompHourly ?? 0)
  const eht = Math.max(0, c.employerHealthTaxHourly ?? 0)
  const benefits = flags.benefitsIncludedInBase ? 0 : Math.max(0, c.benefitsHourly ?? 0)
  const overhead = Math.max(0, c.overheadHourly ?? 0)

  const additional = cpp + ei + vac + stat + wsib + eht + benefits + overhead

  return {
    positionId: position.id,
    roleTitle: position.roleTitle,
    mode: "detailed",
    baseHourlyWageCad: base,
    additionalEmployerCostPerHourCad: additional,
    fullyLoadedHourlyCostCad: base + additional,
  }
}

/**
 * Computes reconciled task-level, role-level, and summary business impact
 * from unrounded underlying values.
 */
export function calculateBusinessImpact(
  dataset: BusinessImpactDataset
): CalculatedBusinessImpact {
  const positionMap = new Map<string, CalculatedPositionImpact>()
  for (const pos of dataset.staffPositions) {
    const rate = resolveFullyLoadedHourlyCost(pos)
    positionMap.set(pos.id, {
      ...rate,
      recoveredHours: 0,
      recoveredLaborCapacityValueCad: 0,
    })
  }

  const categories: CalculatedCategoryImpact[] = dataset.categories.map((cat) => {
    const eligibleTasks = Math.max(0, cat.eligibleCompletedTasks)
    let categoryHours = 0
    let categoryValue = 0

    for (const alloc of cat.roleAllocations) {
      const posImpact = positionMap.get(alloc.positionId)
      if (!posImpact) continue

      const netMinutes = Math.max(
        0,
        alloc.manualBaselineMinutesPerTask - alloc.actualHumanHandlingMinutesPerTask
      )
      const roleHours = (eligibleTasks * netMinutes) / 60
      const roleValue = roleHours * posImpact.fullyLoadedHourlyCostCad

      posImpact.recoveredHours += roleHours
      posImpact.recoveredLaborCapacityValueCad += roleValue

      categoryHours += roleHours
      categoryValue += roleValue
    }

    return {
      id: cat.id,
      label: cat.label,
      eligibleCompletedTasks: eligibleTasks,
      recoveredHours: categoryHours,
      recoveredLaborCapacityValueCad: categoryValue,
    }
  })

  const positions = Array.from(positionMap.values())

  // Count each completed business task only once across categories
  const totalCompletedTasks = categories.reduce(
    (sum, c) => sum + c.eligibleCompletedTasks,
    0
  )
  const totalRecoveredHours = positions.reduce(
    (sum, p) => sum + p.recoveredHours,
    0
  )
  const estimatedRecoveredLaborCapacityValue = positions.reduce(
    (sum, p) => sum + p.recoveredLaborCapacityValueCad,
    0
  )

  const totalBaseValue = positions.reduce(
    (sum, p) => sum + p.recoveredHours * p.baseHourlyWageCad,
    0
  )
  const weightedBaseHourlyWageCad =
    totalRecoveredHours > 0 ? totalBaseValue / totalRecoveredHours : 0
  const weightedFullyLoadedHourlyCostCad =
    totalRecoveredHours > 0
      ? estimatedRecoveredLaborCapacityValue / totalRecoveredHours
      : 0
  const weightedAdditionalEmployerCostCad =
    weightedFullyLoadedHourlyCostCad - weightedBaseHourlyWageCad

  const nexusSubscriptionCostCad = Math.max(0, dataset.nexusSubscriptionCostCad)
  const otherKnownNexusCostsCad = Math.max(0, dataset.otherKnownNexusCostsCad)
  const totalNexusCostsCad = nexusSubscriptionCostCad + otherKnownNexusCostsCad

  const estimatedValueAfterNexusCosts =
    estimatedRecoveredLaborCapacityValue - totalNexusCostsCad

  const realizedPayrollSavings = dataset.realizedPayrollSavingsCad ?? null
  const additionalRevenue = dataset.verifiedAdditionalRevenueCad ?? null
  const hasVerifiedFinancials =
    realizedPayrollSavings !== null || additionalRevenue !== null
  const estimatedNetFinancialBenefit = hasVerifiedFinancials
    ? (realizedPayrollSavings ?? 0) +
      (additionalRevenue ?? 0) -
      totalNexusCostsCad -
      Math.max(0, dataset.implementationCostCad ?? 0)
    : null

  const maxCategoryHours = categories.reduce(
    (max, c) => Math.max(max, c.recoveredHours),
    0
  )

  return {
    totalCompletedTasks,
    totalRecoveredHours,
    weightedBaseHourlyWageCad,
    weightedAdditionalEmployerCostCad,
    weightedFullyLoadedHourlyCostCad,
    nexusSubscriptionCostCad,
    otherKnownNexusCostsCad,
    totalNexusCostsCad,
    positions,
    categories,
    maxCategoryHours,
    financials: {
      estimatedRecoveredLaborCapacityValue,
      realizedPayrollSavings,
      additionalRevenue,
      estimatedValueAfterNexusCosts,
      estimatedNetFinancialBenefit,
    },
  }
}

export function formatCadWhole(amount: number): string {
  const rounded = Math.round(amount)
  const abs = Math.abs(rounded).toLocaleString("en-CA")
  return rounded < 0 ? `-CAD $${abs}` : `CAD $${abs}`
}

export function formatCadExact(amount: number): string {
  const abs = Math.abs(amount).toLocaleString("en-CA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return amount < 0 ? `-CAD $${abs}` : `CAD $${abs}`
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
    nexusSubscriptionCostCad: 99,
    otherKnownNexusCostsCad: 0,
    staffPositions: [
      {
        id: "host-coordinator",
        roleTitle: "Front-of-House / Host",
        laborCost: {
          mode: "simple",
          baseHourlyWageCad: 22,
          employerCostAllowancePct: 20,
        },
      },
      {
        id: "shift-manager",
        roleTitle: "Shift Supervisor",
        laborCost: {
          mode: "simple",
          baseHourlyWageCad: 28,
          employerCostAllowancePct: 20,
        },
      },
    ],
    categories: [
      {
        id: "customer-inquiries",
        label: "Customer Inquiries",
        eligibleCompletedTasks: 180,
        roleAllocations: [
          {
            positionId: "host-coordinator",
            manualBaselineMinutesPerTask: 4.5,
            actualHumanHandlingMinutesPerTask: 1.0,
          },
          {
            positionId: "shift-manager",
            manualBaselineMinutesPerTask: 1.0,
            actualHumanHandlingMinutesPerTask: 0.5,
          },
        ],
      },
      {
        id: "customer-follow-ups",
        label: "Reservation Follow-Ups",
        eligibleCompletedTasks: 90,
        roleAllocations: [
          {
            positionId: "host-coordinator",
            manualBaselineMinutesPerTask: 4.0,
            actualHumanHandlingMinutesPerTask: 1.0,
          },
        ],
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
    nexusSubscriptionCostCad: 99,
    otherKnownNexusCostsCad: 0,
    staffPositions: [
      {
        id: "service-desk",
        roleTitle: "Service Counter",
        laborCost: {
          mode: "simple",
          baseHourlyWageCad: 23,
          employerCostAllowancePct: 20,
        },
      },
      {
        id: "lead-tech",
        roleTitle: "Lead Technician",
        laborCost: {
          mode: "simple",
          baseHourlyWageCad: 32,
          employerCostAllowancePct: 20,
        },
      },
    ],
    categories: [
      {
        id: "repair-status-inquiries",
        label: "Repair Status Inquiries",
        eligibleCompletedTasks: 140,
        roleAllocations: [
          {
            positionId: "service-desk",
            manualBaselineMinutesPerTask: 5.5,
            actualHumanHandlingMinutesPerTask: 1.5,
          },
        ],
      },
      {
        id: "customer-updates",
        label: "Customer Updates",
        eligibleCompletedTasks: 95,
        roleAllocations: [
          {
            positionId: "service-desk",
            manualBaselineMinutesPerTask: 4.0,
            actualHumanHandlingMinutesPerTask: 1.0,
          },
        ],
      },
      {
        id: "quote-follow-ups",
        label: "Quote Follow-Ups",
        eligibleCompletedTasks: 55,
        roleAllocations: [
          {
            positionId: "service-desk",
            manualBaselineMinutesPerTask: 3.0,
            actualHumanHandlingMinutesPerTask: 1.0,
          },
          {
            positionId: "lead-tech",
            manualBaselineMinutesPerTask: 2.0,
            actualHumanHandlingMinutesPerTask: 0.5,
          },
        ],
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
    nexusSubscriptionCostCad: 99,
    otherKnownNexusCostsCad: 0,
    staffPositions: [
      {
        id: "admin-coord",
        roleTitle: "Client Coordinator",
        laborCost: {
          mode: "simple",
          baseHourlyWageCad: 26,
          employerCostAllowancePct: 22,
        },
      },
      {
        id: "advisor",
        roleTitle: "Senior Specialist",
        laborCost: {
          mode: "simple",
          baseHourlyWageCad: 42,
          employerCostAllowancePct: 22,
        },
      },
    ],
    categories: [
      {
        id: "client-intake",
        label: "Client Intake",
        eligibleCompletedTasks: 85,
        roleAllocations: [
          {
            positionId: "admin-coord",
            manualBaselineMinutesPerTask: 5.5,
            actualHumanHandlingMinutesPerTask: 1.5,
          },
          {
            positionId: "advisor",
            manualBaselineMinutesPerTask: 1.5,
            actualHumanHandlingMinutesPerTask: 0.5,
          },
        ],
      },
      {
        id: "appointment-coordination",
        label: "Appointment Coordination",
        eligibleCompletedTasks: 110,
        roleAllocations: [
          {
            positionId: "admin-coord",
            manualBaselineMinutesPerTask: 4.5,
            actualHumanHandlingMinutesPerTask: 1.0,
          },
        ],
      },
      {
        id: "admin-follow-ups",
        label: "Administrative Follow-Ups",
        eligibleCompletedTasks: 75,
        roleAllocations: [
          {
            positionId: "admin-coord",
            manualBaselineMinutesPerTask: 4.5,
            actualHumanHandlingMinutesPerTask: 1.0,
          },
        ],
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
