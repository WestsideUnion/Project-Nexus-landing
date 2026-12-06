/**
 * ============================================================================
 * NEXUS BUSINESS IMPACT DATA MODEL & ROLE-BASED CALCULATION ENGINE (V2.3)
 *
 * Designed for dual use:
 * 1. Public Homepage Section ("Illustrative Demo Data — Not Actual Customer Results")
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
  /** Configured hourly labor cost (CAD) associated with this staff position. */
  hourlyLaborCostCad: number
}

export interface ImpactTaskCategory {
  id: string
  label: string
  /** Eligible completed workflows (counted once even if multiple roles participate). */
  eligibleCompletedTasks: number
  /** Role-level time and labor cost contributions for this workflow category. */
  roleContributions: RoleTaskContribution[]
}

export interface FinancialBenefitCategories {
  /** Sum of eligible role-level recovered capacity value across completed tasks. */
  estimatedLaborCapacityValue: number
  /** Revenue linked to qualifying business outcomes with sufficient evidence (null when unverified). */
  verifiedAdditionalRevenue: number | null
  /** Documented reductions in actual expenditure (null when not tracked/verified). */
  realizedCashSavings: number | null
  /** Sample or configured Nexus subscription cost (CAD/mo). */
  nexusSubscriptionCostCad: number
  /** Other known incremental operating costs (CAD/mo). */
  otherKnownNexusCostsCad: number
  /** Estimated labor capacity value minus known Nexus subscription and operating costs. */
  estimatedNetFinancialBenefit: number
}

export interface BusinessImpactDataset {
  tenantId: string
  industryId?: DemoIndustryId
  industryLabel: string
  reportingPeriod: string
  source: ImpactMeasurementSource
  confidence: MeasurementConfidence
  nexusSubscriptionCostCad: number
  otherKnownNexusCostsCad: number
  categories: ImpactTaskCategory[]
  staffParticipationSummary: string
  outcomeSummary: string
}

export interface CalculatedRoleContribution extends RoleTaskContribution {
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
  hourlyLaborCostCad: number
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
 * Computes role-based business impact metrics from unrounded underlying values.
 * - Counts each workflow once as a completed task while calculating each role's
 *   time and financial contribution separately.
 * - Clamps negative per-role time deltas to 0 so unsupported negative savings
 *   are never silently counted as positive value.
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

        const manualHours = (eligibleTasks * staffCount * manualMin) / 60
        const withNexusHours = (eligibleTasks * staffCount * withNexusMin) / 60
        const recoveredHours =
          (eligibleTasks * staffCount * netMinutesRecoveredPerTask) / 60
        const financialValueCad =
          recoveredHours * Math.max(0, role.hourlyLaborCostCad)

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
            hourlyLaborCostCad: role.hourlyLaborCostCad,
            taskCategoriesCount: 1,
            manualHours,
            withNexusHours,
            recoveredHours,
            financialValueCad,
          })
        }

        return {
          ...role,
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
      (s, r) => s + r.withNexusHandlingMinutes * Math.max(1, r.participatingStaffCount),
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
  const estimatedLaborCapacityValue = categories.reduce(
    (sum, c) => sum + c.financialValueCad,
    0
  )

  const nexusSub = Math.max(0, dataset.nexusSubscriptionCostCad)
  const otherCosts = Math.max(0, dataset.otherKnownNexusCostsCad)
  const totalNexusCostsCad = nexusSub + otherCosts
  const estimatedNetFinancialBenefit =
    estimatedLaborCapacityValue - totalNexusCostsCad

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
      estimatedLaborCapacityValue,
      verifiedAdditionalRevenue: null,
      realizedCashSavings: null,
      nexusSubscriptionCostCad: nexusSub,
      otherKnownNexusCostsCad: otherCosts,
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

export function formatHours(hours: number): string {
  return `${hours.toFixed(1)} hrs`
}

export const DEMO_INDUSTRY_SCENARIOS: BusinessImpactDataset[] = [
  {
    tenantId: "demo-restaurant-hospitality",
    industryId: "restaurant",
    industryLabel: "Restaurant & Hospitality",
    reportingPeriod: "Monthly Illustrative Scenario",
    source: "illustrative-demo",
    confidence: "illustrative",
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
            hourlyLaborCostCad: 22,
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
            hourlyLaborCostCad: 22,
          },
          {
            roleId: "shift-manager",
            roleTitle: "Operations / Shift manager",
            participatingStaffCount: 1,
            manualHandlingMinutes: 1.5,
            withNexusHandlingMinutes: 0.5,
            hourlyLaborCostCad: 32,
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
            hourlyLaborCostCad: 24,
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
            hourlyLaborCostCad: 28,
          },
          {
            roleId: "owner",
            roleTitle: "Owner",
            participatingStaffCount: 1,
            manualHandlingMinutes: 4.0,
            withNexusHandlingMinutes: 1.5,
            hourlyLaborCostCad: 45,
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
            hourlyLaborCostCad: 32,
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
            hourlyLaborCostCad: 23,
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
            hourlyLaborCostCad: 23,
          },
          {
            roleId: "lead-technician",
            roleTitle: "Lead technician",
            participatingStaffCount: 1,
            manualHandlingMinutes: 1.5,
            withNexusHandlingMinutes: 0.5,
            hourlyLaborCostCad: 34,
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
            hourlyLaborCostCad: 21,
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
            hourlyLaborCostCad: 26,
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
            hourlyLaborCostCad: 32,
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
            hourlyLaborCostCad: 24,
          },
          {
            roleId: "senior-advisor",
            roleTitle: "Senior advisor",
            participatingStaffCount: 1,
            manualHandlingMinutes: 2.0,
            withNexusHandlingMinutes: 0.5,
            hourlyLaborCostCad: 48,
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
            hourlyLaborCostCad: 25,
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
            hourlyLaborCostCad: 25,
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
            hourlyLaborCostCad: 34,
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
            hourlyLaborCostCad: 52,
          },
        ],
      },
    ],
  },
]
