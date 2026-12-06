/**
 * ============================================================================
 * NEXUS BUSINESS IMPACT DATA MODEL & FULLY LOADED EMPLOYER COST ENGINE (V2.4)
 *
 * Supports two calculation modes:
 * 1. Simple Mode (Public Homepage):
 *    Base Hourly Wage + Configurable Hypothetical Employer Cost Allowance (%)
 * 2. Detailed Mode (Future Authenticated Customer Dashboard):
 *    Explicit employer cost components per role (CPP/CPP2, EI, vacation pay,
 *    statutory holidays, WSIB/workers' comp, EHT, benefits, optional overhead),
 *    with double-counting guards and optional explicit fully loaded override.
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

export type LaborCostMode = "simple" | "detailed"

export interface EmployerCostComponent {
  amountPerHourCad: number
  /** When true, this component is already included in baseHourlyWageCad and is NOT added again. */
  includedInBaseRate?: boolean
}

export interface DetailedEmployerCostComponents {
  /** Employer CPP and CPP2 contributions (never employee income tax withholding). */
  cppAndCpp2?: EmployerCostComponent
  /** Employer Employment Insurance premiums. */
  eiPremiums?: EmployerCostComponent
  /** Vacation pay and paid leave costs, where not already included. */
  vacationPay?: EmployerCostComponent
  /** Statutory holiday costs, where applicable and not already counted. */
  statutoryHolidays?: EmployerCostComponent
  /** WSIB or applicable provincial workers' compensation premiums. */
  workersComp?: EmployerCostComponent
  /** Employer Health Tax, where applicable. */
  employerHealthTax?: EmployerCostComponent
  /** Employer-funded health, dental, retirement, and other benefits. */
  benefits?: EmployerCostComponent
  /** Optional separately identified employment overhead. */
  employmentOverhead?: EmployerCostComponent
}

export interface RoleLaborCostConfig {
  mode: LaborCostMode
  /** Base hourly wage or salary-equivalent hourly rate (CAD). */
  baseHourlyWageCad: number
  /** Simple Mode: hypothetical or configured employer cost allowance (%). */
  employerCostAllowancePct?: number
  /** Detailed Mode: province/jurisdiction metadata for future statutory rules. */
  provinceCode?: string
  /** Detailed Mode: effective date for payroll rule versioning. */
  effectiveDate?: string
  /** Detailed Mode: explicit fully loaded hourly cost configured by an authorized admin. */
  explicitFullyLoadedHourlyCostCad?: number
  /** Detailed Mode: itemized employer-paid cost components. */
  components?: DetailedEmployerCostComponents
}

export interface ResolvedRoleLaborCost {
  mode: LaborCostMode
  baseHourlyWageCad: number
  additionalEmployerCostPerHourCad: number
  fullyLoadedHourlyCostCad: number
  employerCostAllowancePct: number
}

/**
 * Resolves base wage, additional employer costs, and fully loaded hourly cost.
 * Prevents negative values and double-counting of components already included
 * in the supplied base rate.
 */
export function resolveRoleLaborCost(
  config: RoleLaborCostConfig
): ResolvedRoleLaborCost {
  const base = Math.max(0, config.baseHourlyWageCad)

  if (config.mode === "detailed") {
    if (
      typeof config.explicitFullyLoadedHourlyCostCad === "number" &&
      config.explicitFullyLoadedHourlyCostCad >= base
    ) {
      const fullyLoaded = config.explicitFullyLoadedHourlyCostCad
      const additional = fullyLoaded - base
      const pct = base > 0 ? (additional / base) * 100 : 0
      return {
        mode: "detailed",
        baseHourlyWageCad: base,
        additionalEmployerCostPerHourCad: additional,
        fullyLoadedHourlyCostCad: fullyLoaded,
        employerCostAllowancePct: pct,
      }
    }

    const c = config.components ?? {}
    const componentList: Array<EmployerCostComponent | undefined> = [
      c.cppAndCpp2,
      c.eiPremiums,
      c.vacationPay,
      c.statutoryHolidays,
      c.workersComp,
      c.employerHealthTax,
      c.benefits,
      c.employmentOverhead,
    ]

    const additional = componentList.reduce((sum, item) => {
      if (!item || item.includedInBaseRate) return sum
      return sum + Math.max(0, item.amountPerHourCad)
    }, 0)

    const fullyLoaded = base + additional
    const pct = base > 0 ? (additional / base) * 100 : 0

    return {
      mode: "detailed",
      baseHourlyWageCad: base,
      additionalEmployerCostPerHourCad: additional,
      fullyLoadedHourlyCostCad: fullyLoaded,
      employerCostAllowancePct: pct,
    }
  }

  // Simple Mode (Public Homepage)
  const pct = Math.max(0, config.employerCostAllowancePct ?? 0)
  const additional = base * (pct / 100)
  const fullyLoaded = base + additional

  return {
    mode: "simple",
    baseHourlyWageCad: base,
    additionalEmployerCostPerHourCad: additional,
    fullyLoadedHourlyCostCad: fullyLoaded,
    employerCostAllowancePct: pct,
  }
}

export interface RoleTaskContribution {
  roleId: string
  roleTitle: string
  /**
   * Number of staff in this role genuinely participating in a single task.
   * Defaults to 1; never multiplied arbitrarily by total headcount.
   */
  participatingStaffCount: number
  /** Historical manual handling time in minutes per task for this role. */
  manualHandlingMinutes: number
  /** Remaining human handling/review time in minutes per task with Nexus. */
  withNexusHandlingMinutes: number
  /** Employer labor cost configuration (Simple or Detailed mode). */
  laborCost: RoleLaborCostConfig
}

export interface ImpactTaskCategory {
  id: string
  label: string
  /** Eligible completed workflows (counted once even if multiple roles participate). */
  eligibleCompletedTasks: number
  /** Role-level time and fully loaded labor cost contributions. */
  roleContributions: RoleTaskContribution[]
}

export interface FinancialBenefitCategories {
  /** Employer-cost value of staff time potentially freed for other work. */
  estimatedRecoveredLaborCapacityValue: number
  /** Actual documented reduction in payroll expenditure (null when unverified). */
  realizedPayrollSavings: number | null
  /** Incremental revenue supported by verifiable customer records (null when unverified). */
  additionalRevenue: number | null
  /** Sample or configured Nexus subscription cost (CAD/mo). */
  nexusSubscriptionCostCad: number
  /** Other known incremental operating costs (CAD/mo). */
  otherKnownNexusCostsCad: number
  /**
   * Illustrative capacity value minus known Nexus costs.
   * Retains the capacity distinction; NOT realized profit or cash savings.
   */
  estimatedCapacityValueAfterNexusCosts: number
  /**
   * Calculated only from verified, non-overlapping realized financial benefits
   * (realizedPayrollSavings + additionalRevenue) less Nexus costs.
   * Null when realized savings/revenue are not yet verified.
   */
  estimatedNetFinancialBenefit: number | null
}

export interface BusinessImpactDataset {
  tenantId: string
  industryId?: DemoIndustryId
  industryLabel: string
  reportingPeriod: string
  source: ImpactMeasurementSource
  confidence: MeasurementConfidence
  /** Hypothetical employer-cost allowance % used in Simple Mode demos. */
  employerCostAllowancePct: number
  nexusSubscriptionCostCad: number
  otherKnownNexusCostsCad: number
  categories: ImpactTaskCategory[]
  staffParticipationSummary: string
  outcomeSummary: string
  /** Optional verified financial outcomes for future authenticated dashboards. */
  verifiedRealizedPayrollSavingsCad?: number | null
  verifiedAdditionalRevenueCad?: number | null
}

export interface CalculatedRoleContribution extends RoleTaskContribution {
  resolvedLaborCost: ResolvedRoleLaborCost
  netMinutesRecoveredPerTask: number
  manualHours: number
  withNexusHours: number
  recoveredHours: number
  financialValueCad: number
}

export interface CalculatedTaskCategory extends ImpactTaskCategory {
  roleContributions: CalculatedRoleContribution[]
  primaryRolesLabel: string
  totalManualMinutesPerTask: number
  totalWithNexusMinutesPerTask: number
  manualHours: number
  withNexusHours: number
  recoveredHours: number
  financialValueCad: number
}

export interface CalculatedStaffRoleSummary {
  roleId: string
  roleTitle: string
  baseHourlyWageCad: number
  additionalEmployerCostPerHourCad: number
  fullyLoadedHourlyCostCad: number
  employerCostAllowancePct: number
  taskCategoriesCount: number
  manualHours: number
  withNexusHours: number
  recoveredHours: number
  financialValueCad: number
}

export interface CalculatedBusinessImpact {
  totalCompletedTasks: number
  totalManualHours: number
  totalWithNexusHours: number
  totalRecoveredHours: number
  totalNexusCostsCad: number
  financials: FinancialBenefitCategories
  categories: CalculatedTaskCategory[]
  staffRoles: CalculatedStaffRoleSummary[]
  maxCategoryHours: number
  maxRoleHours: number
}

/**
 * Computes role-based, fully loaded employer cost business impact from unrounded
 * underlying values. Rounds only at display time.
 */
export function calculateBusinessImpact(
  dataset: BusinessImpactDataset
): CalculatedBusinessImpact {
  const roleMap = new Map<string, CalculatedStaffRoleSummary>()

  const categories: CalculatedTaskCategory[] = dataset.categories.map((cat) => {
    const eligibleTasks = Math.max(0, cat.eligibleCompletedTasks)

    const calculatedRoles: CalculatedRoleContribution[] =
      cat.roleContributions.map((role) => {
        const staffCount = Math.max(1, role.participatingStaffCount)
        const manualMin = Math.max(0, role.manualHandlingMinutes)
        const withNexusMin = Math.max(0, role.withNexusHandlingMinutes)
        const netMinutesRecoveredPerTask = Math.max(0, manualMin - withNexusMin)

        const resolvedLaborCost = resolveRoleLaborCost(role.laborCost)
        const manualHours = (eligibleTasks * staffCount * manualMin) / 60
        const withNexusHours = (eligibleTasks * staffCount * withNexusMin) / 60
        const recoveredHours =
          (eligibleTasks * staffCount * netMinutesRecoveredPerTask) / 60
        const financialValueCad =
          recoveredHours * resolvedLaborCost.fullyLoadedHourlyCostCad

        const existing = roleMap.get(role.roleId)
        if (existing) {
          existing.taskCategoriesCount += 1
          existing.manualHours += manualHours
          existing.withNexusHours += withNexusHours
          existing.recoveredHours += recoveredHours
          existing.financialValueCad += financialValueCad
        } else {
          roleMap.set(role.roleId, {
            roleId: role.roleId,
            roleTitle: role.roleTitle,
            baseHourlyWageCad: resolvedLaborCost.baseHourlyWageCad,
            additionalEmployerCostPerHourCad:
              resolvedLaborCost.additionalEmployerCostPerHourCad,
            fullyLoadedHourlyCostCad:
              resolvedLaborCost.fullyLoadedHourlyCostCad,
            employerCostAllowancePct:
              resolvedLaborCost.employerCostAllowancePct,
            taskCategoriesCount: 1,
            manualHours,
            withNexusHours,
            recoveredHours,
            financialValueCad,
          })
        }

        return {
          ...role,
          resolvedLaborCost,
          netMinutesRecoveredPerTask,
          manualHours,
          withNexusHours,
          recoveredHours,
          financialValueCad,
        }
      })

    const manualHours = calculatedRoles.reduce((s, r) => s + r.manualHours, 0)
    const withNexusHours = calculatedRoles.reduce(
      (s, r) => s + r.withNexusHours,
      0
    )
    const recoveredHours = calculatedRoles.reduce(
      (s, r) => s + r.recoveredHours,
      0
    )
    const financialValueCad = calculatedRoles.reduce(
      (s, r) => s + r.financialValueCad,
      0
    )
    const totalManualMinutesPerTask = calculatedRoles.reduce(
      (s, r) => s + r.manualHandlingMinutes * Math.max(1, r.participatingStaffCount),
      0
    )
    const totalWithNexusMinutesPerTask = calculatedRoles.reduce(
      (s, r) =>
        s + r.withNexusHandlingMinutes * Math.max(1, r.participatingStaffCount),
      0
    )

    return {
      ...cat,
      eligibleCompletedTasks: eligibleTasks,
      roleContributions: calculatedRoles,
      primaryRolesLabel: calculatedRoles.map((r) => r.roleTitle).join(" / "),
      totalManualMinutesPerTask,
      totalWithNexusMinutesPerTask,
      manualHours,
      withNexusHours,
      recoveredHours,
      financialValueCad,
    }
  })

  const staffRoles = Array.from(roleMap.values()).sort(
    (a, b) => b.recoveredHours - a.recoveredHours
  )

  const totalCompletedTasks = categories.reduce(
    (sum, c) => sum + c.eligibleCompletedTasks,
    0
  )
  const totalManualHours = categories.reduce((sum, c) => sum + c.manualHours, 0)
  const totalWithNexusHours = categories.reduce(
    (sum, c) => sum + c.withNexusHours,
    0
  )
  const totalRecoveredHours = categories.reduce(
    (sum, c) => sum + c.recoveredHours,
    0
  )
  const estimatedRecoveredLaborCapacityValue = categories.reduce(
    (sum, c) => sum + c.financialValueCad,
    0
  )

  const nexusSub = Math.max(0, dataset.nexusSubscriptionCostCad)
  const otherCosts = Math.max(0, dataset.otherKnownNexusCostsCad)
  const totalNexusCostsCad = nexusSub + otherCosts
  const estimatedCapacityValueAfterNexusCosts =
    estimatedRecoveredLaborCapacityValue - totalNexusCostsCad

  const realizedPayroll = dataset.verifiedRealizedPayrollSavingsCad ?? null
  const addlRevenue = dataset.verifiedAdditionalRevenueCad ?? null
  const hasVerifiedRealized = realizedPayroll !== null || addlRevenue !== null
  const estimatedNetFinancialBenefit = hasVerifiedRealized
    ? (realizedPayroll ?? 0) + (addlRevenue ?? 0) - totalNexusCostsCad
    : null

  const maxCategoryHours = categories.reduce(
    (max, c) => Math.max(max, c.manualHours, c.recoveredHours),
    0
  )
  const maxRoleHours = staffRoles.reduce(
    (max, r) => Math.max(max, r.manualHours, r.recoveredHours),
    0
  )

  return {
    totalCompletedTasks,
    totalManualHours,
    totalWithNexusHours,
    totalRecoveredHours,
    totalNexusCostsCad,
    financials: {
      estimatedRecoveredLaborCapacityValue,
      realizedPayrollSavings: realizedPayroll,
      additionalRevenue: addlRevenue,
      nexusSubscriptionCostCad: nexusSub,
      otherKnownNexusCostsCad: otherCosts,
      estimatedCapacityValueAfterNexusCosts,
      estimatedNetFinancialBenefit,
    },
    categories,
    staffRoles,
    maxCategoryHours,
    maxRoleHours,
  }
}

export function formatCadWhole(amount: number): string {
  const rounded = Math.round(amount)
  const abs = Math.abs(rounded).toLocaleString("en-CA")
  return rounded < 0 ? `-CAD $${abs}` : `CAD $${abs}`
}

export function formatCadExact(amount: number): string {
  const abs = Math.abs(amount).toFixed(2)
  return amount < 0 ? `-CAD $${abs}` : `CAD $${abs}`
}

export function formatHours(hours: number): string {
  return `${hours.toFixed(1)} hrs`
}

/**
 * Hypothetical employer cost allowance (%) for public homepage Simple Mode demos.
 * Represents illustrative CPP, EI, vacation pay, statutory holidays, workers' comp,
 * and benefits—explicitly NOT a universal rate for all Canadian employers.
 */
const DEMO_EMPLOYER_ALLOWANCE_PCT = 18

export const DEMO_INDUSTRY_SCENARIOS: BusinessImpactDataset[] = [
  {
    tenantId: "demo-restaurant-hospitality",
    industryId: "restaurant",
    industryLabel: "Restaurant & Hospitality",
    reportingPeriod: "Monthly Illustrative Scenario",
    source: "illustrative-demo",
    confidence: "illustrative",
    employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
    nexusSubscriptionCostCad: 99,
    otherKnownNexusCostsCad: 0,
    staffParticipationSummary:
      "These workflows typically involve front-desk staff, coordinators, and managers. Nexus could help reduce repetitive administrative work across these roles.",
    outcomeSummary:
      "Nexus helps organize incoming requests, reservation follow-ups, and shift coordination—giving your team more time for guests.",
    categories: [
      {
        id: "customer-inquiries",
        label: "Customer inquiries",
        eligibleCompletedTasks: 180,
        roleContributions: [
          {
            roleId: "front-desk-host",
            roleTitle: "Front desk / Host",
            participatingStaffCount: 1,
            manualHandlingMinutes: 4.5,
            withNexusHandlingMinutes: 1.0,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 22,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "reservation-coordination",
        label: "Reservation coordination",
        eligibleCompletedTasks: 95,
        roleContributions: [
          {
            roleId: "front-desk-host",
            roleTitle: "Front desk / Host",
            participatingStaffCount: 1,
            manualHandlingMinutes: 3.5,
            withNexusHandlingMinutes: 1.0,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 22,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
          {
            roleId: "shift-manager",
            roleTitle: "Operations / Shift manager",
            participatingStaffCount: 1,
            manualHandlingMinutes: 1.5,
            withNexusHandlingMinutes: 0.5,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 32,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "customer-follow-ups",
        label: "Customer follow-ups",
        eligibleCompletedTasks: 75,
        roleContributions: [
          {
            roleId: "customer-service-admin",
            roleTitle: "Customer service / Admin",
            participatingStaffCount: 1,
            manualHandlingMinutes: 4.0,
            withNexusHandlingMinutes: 1.0,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 24,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "marketing-tasks",
        label: "Marketing tasks",
        eligibleCompletedTasks: 24,
        roleContributions: [
          {
            roleId: "marketing-coordinator",
            roleTitle: "Marketing coordinator",
            participatingStaffCount: 1,
            manualHandlingMinutes: 12.0,
            withNexusHandlingMinutes: 3.0,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 28,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
          {
            roleId: "owner",
            roleTitle: "Owner",
            participatingStaffCount: 1,
            manualHandlingMinutes: 4.0,
            withNexusHandlingMinutes: 1.5,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 45,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "staff-task-coordination",
        label: "Staff task coordination",
        eligibleCompletedTasks: 46,
        roleContributions: [
          {
            roleId: "shift-manager",
            roleTitle: "Operations / Shift manager",
            participatingStaffCount: 1,
            manualHandlingMinutes: 5.0,
            withNexusHandlingMinutes: 1.5,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 32,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
    ],
  },
  {
    tenantId: "demo-retail-repair",
    industryId: "retail",
    industryLabel: "Retail & Repair",
    reportingPeriod: "Monthly Illustrative Scenario",
    source: "illustrative-demo",
    confidence: "illustrative",
    employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
    nexusSubscriptionCostCad: 99,
    otherKnownNexusCostsCad: 0,
    staffParticipationSummary:
      "These workflows typically involve service counter staff, lead technicians, and store managers. Nexus could help keep repair updates and quotes organized across your team.",
    outcomeSummary:
      "Nexus helps keep customers informed and repair-related communication organized, giving staff more time for hands-on service.",
    categories: [
      {
        id: "repair-status-inquiries",
        label: "Repair status inquiries",
        eligibleCompletedTasks: 140,
        roleContributions: [
          {
            roleId: "service-counter",
            roleTitle: "Service counter",
            participatingStaffCount: 1,
            manualHandlingMinutes: 4.5,
            withNexusHandlingMinutes: 1.0,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 23,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "customer-updates",
        label: "Customer updates & pickups",
        eligibleCompletedTasks: 95,
        roleContributions: [
          {
            roleId: "service-counter",
            roleTitle: "Service counter",
            participatingStaffCount: 1,
            manualHandlingMinutes: 3.5,
            withNexusHandlingMinutes: 1.0,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 23,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
          {
            roleId: "lead-technician",
            roleTitle: "Lead technician",
            participatingStaffCount: 1,
            manualHandlingMinutes: 1.5,
            withNexusHandlingMinutes: 0.5,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 34,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "product-inquiries",
        label: "Product & stock inquiries",
        eligibleCompletedTasks: 70,
        roleContributions: [
          {
            roleId: "sales-associate",
            roleTitle: "Sales associate",
            participatingStaffCount: 1,
            manualHandlingMinutes: 4.0,
            withNexusHandlingMinutes: 1.0,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 21,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "quote-follow-ups",
        label: "Quote follow-ups",
        eligibleCompletedTasks: 55,
        roleContributions: [
          {
            roleId: "service-advisor",
            roleTitle: "Service advisor / Admin",
            participatingStaffCount: 1,
            manualHandlingMinutes: 5.0,
            withNexusHandlingMinutes: 1.5,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 26,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "supplier-inventory-notes",
        label: "Parts & supplier coordination",
        eligibleCompletedTasks: 30,
        roleContributions: [
          {
            roleId: "store-manager",
            roleTitle: "Store manager",
            participatingStaffCount: 1,
            manualHandlingMinutes: 6.0,
            withNexusHandlingMinutes: 2.0,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 32,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
    ],
  },
  {
    tenantId: "demo-professional-services",
    industryId: "professional",
    industryLabel: "Professional Services",
    reportingPeriod: "Monthly Illustrative Scenario",
    source: "illustrative-demo",
    confidence: "illustrative",
    employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
    nexusSubscriptionCostCad: 99,
    otherKnownNexusCostsCad: 0,
    staffParticipationSummary:
      "These workflows typically involve intake staff, administrative coordinators, and practice leads. Nexus could help keep client communication and scheduling moving smoothly.",
    outcomeSummary:
      "Nexus helps organize repetitive administrative workflows and keeps important follow-ups visible to the right people.",
    categories: [
      {
        id: "client-intake",
        label: "Client intake & triage",
        eligibleCompletedTasks: 85,
        roleContributions: [
          {
            roleId: "intake-reception",
            roleTitle: "Intake / Reception",
            participatingStaffCount: 1,
            manualHandlingMinutes: 5.5,
            withNexusHandlingMinutes: 1.5,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 24,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
          {
            roleId: "senior-advisor",
            roleTitle: "Senior advisor",
            participatingStaffCount: 1,
            manualHandlingMinutes: 2.0,
            withNexusHandlingMinutes: 0.5,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 48,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "appointment-coordination",
        label: "Appointment coordination",
        eligibleCompletedTasks: 110,
        roleContributions: [
          {
            roleId: "admin-coordinator",
            roleTitle: "Administrative coordinator",
            participatingStaffCount: 1,
            manualHandlingMinutes: 4.5,
            withNexusHandlingMinutes: 1.0,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 25,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "admin-follow-ups",
        label: "Administrative follow-ups",
        eligibleCompletedTasks: 75,
        roleContributions: [
          {
            roleId: "admin-coordinator",
            roleTitle: "Administrative coordinator",
            participatingStaffCount: 1,
            manualHandlingMinutes: 4.5,
            withNexusHandlingMinutes: 1.0,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 25,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "information-organization",
        label: "Information organization",
        eligibleCompletedTasks: 40,
        roleContributions: [
          {
            roleId: "office-manager",
            roleTitle: "Office manager",
            participatingStaffCount: 1,
            manualHandlingMinutes: 6.5,
            withNexusHandlingMinutes: 2.0,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 34,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
      {
        id: "client-status-updates",
        label: "Client check-ins & updates",
        eligibleCompletedTasks: 30,
        roleContributions: [
          {
            roleId: "practice-lead",
            roleTitle: "Practice lead / Owner",
            participatingStaffCount: 1,
            manualHandlingMinutes: 5.0,
            withNexusHandlingMinutes: 1.5,
            laborCost: {
              mode: "simple",
              baseHourlyWageCad: 52,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
    ],
  },
]
