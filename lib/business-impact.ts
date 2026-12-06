/**
 * ============================================================================
 * NEXUS BUSINESS IMPACT DATA MODEL & GLOBAL EMPLOYER COST ENGINE
 *
 * Configurable by:
 * - Country (Canada / United States)
 * - Province / State
 * - Local Currency (CAD / USD — never auto-converted from CAD)
 * - Staff Position & Employer-Cost Mode (Simple illustrative allowance vs.
 *   Detailed statutory/owner-configured components)
 *
 * CRITICAL NOTICE:
 * Public scenarios below contain hypothetical demonstration figures based on
 * average client workflows, not verified customer results, guaranteed savings,
 * or realized ROI. Official US USD pricing is not published and is never
 * auto-converted from CAD.
 * ============================================================================
 */

import {
  MARKET_PROFILES,
  MarketCountryCode,
  REGIONAL_PACKAGE_PRICING,
  SupportedCurrencyCode,
  SupportedLocale,
  formatLocaleCurrency,
  formatLocaleNumber,
} from "@/lib/i18n/market-config"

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
  amountPerHour: number
  /** When true, this component is already included in baseHourlyWage and is NOT added again. */
  includedInBaseRate?: boolean
}

export interface DetailedEmployerCostComponents {
  /** Employer pension/social contributions (e.g., CPP/CPP2 or FICA), never employee tax withholding. */
  employerPayrollContributions?: EmployerCostComponent
  /** Employer unemployment insurance premiums (e.g., EI or FUTA/SUTA). */
  unemploymentInsurance?: EmployerCostComponent
  /** Vacation pay and paid leave costs, where not already included. */
  vacationPay?: EmployerCostComponent
  /** Statutory holiday costs, where applicable and not already counted. */
  statutoryHolidays?: EmployerCostComponent
  /** WSIB or state workers' compensation premiums. */
  workersComp?: EmployerCostComponent
  /** Employer Health Tax or local payroll tax, where applicable. */
  employerHealthOrLocalTax?: EmployerCostComponent
  /** Employer-funded health, dental, retirement, and other benefits. */
  benefits?: EmployerCostComponent
  /** Optional separately identified employment overhead. */
  employmentOverhead?: EmployerCostComponent
}

export interface RoleLaborCostConfig {
  mode: LaborCostMode
  currency: SupportedCurrencyCode
  /** Base hourly wage or salary-equivalent hourly rate in local currency. */
  baseHourlyWage: number
  /** Simple Mode: hypothetical or owner-configured employer cost allowance (%). */
  employerCostAllowancePct?: number
  /** Detailed Mode: country & province/state metadata for future statutory rules. */
  countryCode?: MarketCountryCode
  regionCode?: string
  /** Detailed Mode: effective date for payroll rule versioning. */
  effectiveDate?: string
  /** Detailed Mode: explicit fully loaded hourly cost configured by an authorized admin. */
  explicitFullyLoadedHourlyCost?: number
  /** Detailed Mode: itemized employer-paid cost components. */
  components?: DetailedEmployerCostComponents
}

export interface ResolvedRoleLaborCost {
  mode: LaborCostMode
  currency: SupportedCurrencyCode
  baseHourlyWage: number
  additionalEmployerCostPerHour: number
  fullyLoadedHourlyCost: number
  employerCostAllowancePct: number
}

/**
 * Resolves base wage, additional employer costs, and fully loaded hourly cost.
 * Separates employer-cost assumptions from statutory rules and prevents
 * double-counting of components already included in the supplied base rate.
 */
export function resolveRoleLaborCost(
  config: RoleLaborCostConfig
): ResolvedRoleLaborCost {
  const base = Math.max(0, config.baseHourlyWage)

  if (config.mode === "detailed") {
    if (
      typeof config.explicitFullyLoadedHourlyCost === "number" &&
      config.explicitFullyLoadedHourlyCost >= base
    ) {
      const fullyLoaded = config.explicitFullyLoadedHourlyCost
      const additional = fullyLoaded - base
      const pct = base > 0 ? (additional / base) * 100 : 0
      return {
        mode: "detailed",
        currency: config.currency,
        baseHourlyWage: base,
        additionalEmployerCostPerHour: additional,
        fullyLoadedHourlyCost: fullyLoaded,
        employerCostAllowancePct: pct,
      }
    }

    const c = config.components ?? {}
    const componentList: Array<EmployerCostComponent | undefined> = [
      c.employerPayrollContributions,
      c.unemploymentInsurance,
      c.vacationPay,
      c.statutoryHolidays,
      c.workersComp,
      c.employerHealthOrLocalTax,
      c.benefits,
      c.employmentOverhead,
    ]

    const additional = componentList.reduce((sum, item) => {
      if (!item || item.includedInBaseRate) return sum
      return sum + Math.max(0, item.amountPerHour)
    }, 0)

    const fullyLoaded = base + additional
    const pct = base > 0 ? (additional / base) * 100 : 0

    return {
      mode: "detailed",
      currency: config.currency,
      baseHourlyWage: base,
      additionalEmployerCostPerHour: additional,
      fullyLoadedHourlyCost: fullyLoaded,
      employerCostAllowancePct: pct,
    }
  }

  // Simple Mode (Public Homepage / Owner-configured allowance)
  const pct = Math.max(0, config.employerCostAllowancePct ?? 0)
  const additional = base * (pct / 100)
  const fullyLoaded = base + additional

  return {
    mode: "simple",
    currency: config.currency,
    baseHourlyWage: base,
    additionalEmployerCostPerHour: additional,
    fullyLoadedHourlyCost: fullyLoaded,
    employerCostAllowancePct: pct,
  }
}

export interface RoleTaskContribution {
  roleId: string
  roleTitle: string
  participatingStaffCount: number
  manualHandlingMinutes: number
  withNexusHandlingMinutes: number
  laborCost: RoleLaborCostConfig
}

export interface ImpactTaskCategory {
  id: string
  label: string
  eligibleCompletedTasks: number
  roleContributions: RoleTaskContribution[]
}

export interface FinancialBenefitCategories {
  currency: SupportedCurrencyCode
  /** Employer-cost value of staff time potentially freed for other work. */
  estimatedRecoveredLaborCapacityValue: number
  /** Actual documented reduction in payroll expenditure (null when unverified). */
  realizedPayrollSavings: number | null
  /** Incremental revenue supported by verifiable customer records (null when unverified). */
  additionalRevenue: number | null
  /** Published or configured Nexus subscription cost (null if unpublished for market). */
  nexusSubscriptionCost: number | null
  /** Other known incremental operating costs. */
  otherKnownNexusCosts: number
  /**
   * Capacity value minus known Nexus costs (null when market pricing is unpublished).
   * Retains the capacity distinction; NOT realized profit or cash savings.
   */
  estimatedCapacityValueAfterNexusCosts: number | null
  /**
   * Calculated only from verified, non-overlapping realized financial benefits
   * less Nexus costs. Null when realized savings/revenue are not yet verified.
   */
  estimatedNetFinancialBenefit: number | null
}

export interface BusinessImpactDataset {
  tenantId: string
  industryId?: DemoIndustryId
  industryLabel: string
  countryCode: MarketCountryCode
  regionCode: string
  currency: SupportedCurrencyCode
  locale: SupportedLocale
  reportingPeriod: string
  source: ImpactMeasurementSource
  confidence: MeasurementConfidence
  employerCostAllowancePct: number
  /** Null when official market pricing is not published (e.g., US USD). */
  nexusSubscriptionCost: number | null
  otherKnownNexusCosts: number
  categories: ImpactTaskCategory[]
  staffParticipationSummary: string
  outcomeSummary: string
  verifiedRealizedPayrollSavings?: number | null
  verifiedAdditionalRevenue?: number | null
}

export interface ImpactCalculationOverrides {
  countryCode?: MarketCountryCode
  regionCode?: string
  employerCostAllowancePct?: number
  /** Optional owner-configured base hourly wages keyed by roleId. */
  roleBaseWages?: Record<string, number>
}

export interface CalculatedRoleContribution extends RoleTaskContribution {
  resolvedLaborCost: ResolvedRoleLaborCost
  netMinutesRecoveredPerTask: number
  manualHours: number
  withNexusHours: number
  recoveredHours: number
  financialValue: number
}

export interface CalculatedTaskCategory extends ImpactTaskCategory {
  roleContributions: CalculatedRoleContribution[]
  primaryRolesLabel: string
  totalManualMinutesPerTask: number
  totalWithNexusMinutesPerTask: number
  manualHours: number
  withNexusHours: number
  recoveredHours: number
  financialValue: number
}

export interface CalculatedStaffRoleSummary {
  roleId: string
  roleTitle: string
  currency: SupportedCurrencyCode
  baseHourlyWage: number
  additionalEmployerCostPerHour: number
  fullyLoadedHourlyCost: number
  employerCostAllowancePct: number
  taskCategoriesCount: number
  manualHours: number
  withNexusHours: number
  recoveredHours: number
  financialValue: number
}

export interface CalculatedBusinessImpact {
  countryCode: MarketCountryCode
  regionCode: string
  currency: SupportedCurrencyCode
  locale: SupportedLocale
  totalCompletedTasks: number
  totalManualHours: number
  totalWithNexusHours: number
  totalRecoveredHours: number
  /** Percentage of manual baseline workflow hours recovered: (recovered / manual) * 100 */
  timeReductionPct: number
  totalNexusCosts: number | null
  financials: FinancialBenefitCategories
  categories: CalculatedTaskCategory[]
  staffRoles: CalculatedStaffRoleSummary[]
  maxCategoryHours: number
  maxRoleHours: number
}

/**
 * Separate US-specific illustrative hourly base wage assumptions (USD).
 * Never auto-converted from Canadian wage data.
 */
const US_ILLUSTRATIVE_ROLE_WAGES: Record<string, number> = {
  "front-desk-host": 22,
  "shift-manager": 32,
  "customer-service-admin": 24,
  "marketing-coordinator": 28,
  owner: 45,
  "service-counter": 20,
  "lead-technician": 30,
  "sales-associate": 18,
  "service-advisor": 24,
  "store-manager": 30,
  "intake-reception": 22,
  "senior-advisor": 44,
  "admin-coordinator": 23,
  "office-manager": 31,
  "practice-lead": 48,
}

/**
 * Computes role-based, fully loaded employer cost business impact from unrounded
 * underlying values. Rounds only at display time.
 */
export function calculateBusinessImpact(
  dataset: BusinessImpactDataset,
  overrides?: ImpactCalculationOverrides
): CalculatedBusinessImpact {
  const countryCode = overrides?.countryCode ?? dataset.countryCode
  const market = MARKET_PROFILES[countryCode]
  const regionCode = overrides?.regionCode ?? market.defaultRegionCode
  const currency = market.currency
  const locale = market.defaultLocale
  const allowancePct =
    overrides?.employerCostAllowancePct ?? market.illustrativeEmployerCostAllowancePct

  const roleMap = new Map<string, CalculatedStaffRoleSummary>()

  const categories: CalculatedTaskCategory[] = dataset.categories.map((cat) => {
    const eligibleTasks = Math.max(0, cat.eligibleCompletedTasks)

    const calculatedRoles: CalculatedRoleContribution[] =
      cat.roleContributions.map((role) => {
        const staffCount = Math.max(1, role.participatingStaffCount)
        const manualMin = Math.max(0, role.manualHandlingMinutes)
        const withNexusMin = Math.max(0, role.withNexusHandlingMinutes)
        const netMinutesRecoveredPerTask = Math.max(0, manualMin - withNexusMin)

        const baseWageOverride = overrides?.roleBaseWages?.[role.roleId]
        const marketDefaultWage =
          countryCode === "US" && typeof US_ILLUSTRATIVE_ROLE_WAGES[role.roleId] === "number"
            ? US_ILLUSTRATIVE_ROLE_WAGES[role.roleId]
            : role.laborCost.baseHourlyWage
        const effectiveConfig: RoleLaborCostConfig = {
          ...role.laborCost,
          currency,
          countryCode,
          regionCode,
          baseHourlyWage:
            typeof baseWageOverride === "number"
              ? Math.max(0, baseWageOverride)
              : marketDefaultWage,
          employerCostAllowancePct:
            role.laborCost.mode === "simple"
              ? allowancePct
              : role.laborCost.employerCostAllowancePct,
        }

        const resolvedLaborCost = resolveRoleLaborCost(effectiveConfig)
        const manualHours = (eligibleTasks * staffCount * manualMin) / 60
        const withNexusHours = (eligibleTasks * staffCount * withNexusMin) / 60
        const recoveredHours =
          (eligibleTasks * staffCount * netMinutesRecoveredPerTask) / 60
        const financialValue =
          recoveredHours * resolvedLaborCost.fullyLoadedHourlyCost

        const existing = roleMap.get(role.roleId)
        if (existing) {
          existing.taskCategoriesCount += 1
          existing.manualHours += manualHours
          existing.withNexusHours += withNexusHours
          existing.recoveredHours += recoveredHours
          existing.financialValue += financialValue
        } else {
          roleMap.set(role.roleId, {
            roleId: role.roleId,
            roleTitle: role.roleTitle,
            currency,
            baseHourlyWage: resolvedLaborCost.baseHourlyWage,
            additionalEmployerCostPerHour:
              resolvedLaborCost.additionalEmployerCostPerHour,
            fullyLoadedHourlyCost:
              resolvedLaborCost.fullyLoadedHourlyCost,
            employerCostAllowancePct:
              resolvedLaborCost.employerCostAllowancePct,
            taskCategoriesCount: 1,
            manualHours,
            withNexusHours,
            recoveredHours,
            financialValue,
          })
        }

        return {
          ...role,
          laborCost: effectiveConfig,
          resolvedLaborCost,
          netMinutesRecoveredPerTask,
          manualHours,
          withNexusHours,
          recoveredHours,
          financialValue,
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
    const financialValue = calculatedRoles.reduce(
      (s, r) => s + r.financialValue,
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
      financialValue,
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
  const timeReductionPct =
    totalManualHours > 0 ? (totalRecoveredHours / totalManualHours) * 100 : 0
  const estimatedRecoveredLaborCapacityValue = categories.reduce(
    (sum, c) => sum + c.financialValue,
    0
  )

  // Separate CAD & USD pricing: never auto-convert CAD pricing into USD.
  const regionalCloud = REGIONAL_PACKAGE_PRICING[countryCode].cloud
  const nexusSub =
    countryCode === dataset.countryCode
      ? dataset.nexusSubscriptionCost
      : regionalCloud.isApproved
        ? regionalCloud.monthlyAmount
        : null
  const otherCosts = Math.max(0, dataset.otherKnownNexusCosts)
  const totalNexusCosts = nexusSub !== null ? Math.max(0, nexusSub) + otherCosts : null

  const estimatedCapacityValueAfterNexusCosts =
    totalNexusCosts !== null
      ? estimatedRecoveredLaborCapacityValue - totalNexusCosts
      : null

  const realizedPayroll = dataset.verifiedRealizedPayrollSavings ?? null
  const addlRevenue = dataset.verifiedAdditionalRevenue ?? null
  const hasVerifiedRealized = realizedPayroll !== null || addlRevenue !== null
  const estimatedNetFinancialBenefit =
    hasVerifiedRealized && totalNexusCosts !== null
      ? (realizedPayroll ?? 0) + (addlRevenue ?? 0) - totalNexusCosts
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
    countryCode,
    regionCode,
    currency,
    locale,
    totalCompletedTasks,
    totalManualHours,
    totalWithNexusHours,
    totalRecoveredHours,
    timeReductionPct,
    totalNexusCosts,
    financials: {
      currency,
      estimatedRecoveredLaborCapacityValue,
      realizedPayrollSavings: realizedPayroll,
      additionalRevenue: addlRevenue,
      nexusSubscriptionCost: nexusSub,
      otherKnownNexusCosts: otherCosts,
      estimatedCapacityValueAfterNexusCosts,
      estimatedNetFinancialBenefit,
    },
    categories,
    staffRoles,
    maxCategoryHours,
    maxRoleHours,
  }
}

export function formatCurrencyWhole(
  amount: number,
  currency: SupportedCurrencyCode = "CAD",
  locale: SupportedLocale = "en-CA"
): string {
  return formatLocaleCurrency(Math.round(amount), currency, locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
}

export function formatCurrencyExact(
  amount: number,
  currency: SupportedCurrencyCode = "CAD",
  locale: SupportedLocale = "en-CA"
): string {
  return formatLocaleCurrency(amount, currency, locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function formatHours(
  hours: number,
  locale: SupportedLocale = "en-CA"
): string {
  return `${formatLocaleNumber(hours, locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })} hrs`
}

const DEMO_EMPLOYER_ALLOWANCE_PCT = 18

export const DEMO_INDUSTRY_SCENARIOS: BusinessImpactDataset[] = [
  {
    tenantId: "demo-restaurant-hospitality",
    industryId: "restaurant",
    industryLabel: "Restaurant & Hospitality",
    countryCode: "CA",
    regionCode: "ON",
    currency: "CAD",
    locale: "en-CA",
    reportingPeriod: "Monthly Illustrative Scenario",
    source: "illustrative-demo",
    confidence: "illustrative",
    employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
    nexusSubscriptionCost: 99,
    otherKnownNexusCosts: 0,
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
              currency: "CAD",
              baseHourlyWage: 24,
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
              currency: "CAD",
              baseHourlyWage: 24,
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
              currency: "CAD",
              baseHourlyWage: 34,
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
              currency: "CAD",
              baseHourlyWage: 26,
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
              currency: "CAD",
              baseHourlyWage: 30,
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
              currency: "CAD",
              baseHourlyWage: 48,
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
              currency: "CAD",
              baseHourlyWage: 34,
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
    countryCode: "CA",
    regionCode: "ON",
    currency: "CAD",
    locale: "en-CA",
    reportingPeriod: "Monthly Illustrative Scenario",
    source: "illustrative-demo",
    confidence: "illustrative",
    employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
    nexusSubscriptionCost: 99,
    otherKnownNexusCosts: 0,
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
              currency: "CAD",
              baseHourlyWage: 23,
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
              currency: "CAD",
              baseHourlyWage: 23,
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
              currency: "CAD",
              baseHourlyWage: 34,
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
              currency: "CAD",
              baseHourlyWage: 21,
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
              currency: "CAD",
              baseHourlyWage: 26,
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
              currency: "CAD",
              baseHourlyWage: 34,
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
    countryCode: "CA",
    regionCode: "ON",
    currency: "CAD",
    locale: "en-CA",
    reportingPeriod: "Monthly Illustrative Scenario",
    source: "illustrative-demo",
    confidence: "illustrative",
    employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
    nexusSubscriptionCost: 99,
    otherKnownNexusCosts: 0,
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
              currency: "CAD",
              baseHourlyWage: 26,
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
              currency: "CAD",
              baseHourlyWage: 48,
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
              currency: "CAD",
              baseHourlyWage: 25,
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
              currency: "CAD",
              baseHourlyWage: 25,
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
              currency: "CAD",
              baseHourlyWage: 34,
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
              currency: "CAD",
              baseHourlyWage: 52,
              employerCostAllowancePct: DEMO_EMPLOYER_ALLOWANCE_PCT,
            },
          },
        ],
      },
    ],
  },
]
