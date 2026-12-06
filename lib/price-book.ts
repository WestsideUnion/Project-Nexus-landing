/**
 * ============================================================================
 * NEXUS REGIONAL PRICE BOOK v1.1 (2026-12-06)
 *
 * Source of truth matching `nexus_price_book_v1_1.json`.
 * - Amounts are stored in integer minor units (cents) with explicit currency codes.
 * - Independent regional price books: NEVER auto-convert CAD <-> USD via FX.
 * - US core package prices (Cloud US$79, Edge US$399, Edge setup US$1,199) are
 *   configured for website display with a regional launch-gate notice.
 * - US add-on proposals remain disabled (`USD_ADDONS_APPROVED = false`) and
 *   MUST NOT be published or enabled for checkout until individually approved.
 * ============================================================================
 */

export const PRICE_BOOK_VERSION = "1.1"
export const PRICE_BOOK_DATE = "2026-12-06"
export const USD_ADDONS_APPROVED = false

export type PriceBookMarketCode = "CA" | "US"
export type PriceBookCurrency = "CAD" | "USD"
export type ServiceLaunchStatus =
  | "current_public_offer"
  | "pending_regional_launch_gate"

export interface CorePlanPriceRecord {
  monthlyFromMinor: number | null
  mandatorySetupMinor: number | null
  customQuote?: boolean
  implementationCustomQuote?: boolean
}

export interface AddOnPriceRecord {
  oneTimeMinor?: number
  monthlyFromMinor?: number
  setupQuoted?: boolean
}

export interface MarketPriceBook {
  currency: PriceBookCurrency
  locale: "en-CA" | "en-US"
  serviceStatus: ServiceLaunchStatus
  plans: {
    cloud: CorePlanPriceRecord
    edge: CorePlanPriceRecord
    enterprise: CorePlanPriceRecord
  }
  addOns: Record<string, AddOnPriceRecord>
  addOnsPublished: boolean
}

export const NEXUS_PRICE_BOOK_V1_1: Record<PriceBookMarketCode, MarketPriceBook> = {
  CA: {
    currency: "CAD",
    locale: "en-CA",
    serviceStatus: "current_public_offer",
    plans: {
      cloud: { monthlyFromMinor: 9900, mandatorySetupMinor: 0 },
      edge: { monthlyFromMinor: 49900, mandatorySetupMinor: 149900 },
      enterprise: {
        monthlyFromMinor: null,
        mandatorySetupMinor: null,
        customQuote: true,
        implementationCustomQuote: true,
      },
    },
    addOns: {
      ai_starter: { oneTimeMinor: 1500 },
      ai_growth: { oneTimeMinor: 3500 },
      ai_expansion: { oneTimeMinor: 6500 },
      business_connections: { monthlyFromMinor: 1900, setupQuoted: true },
      additional_channel: { monthlyFromMinor: 1900 },
      additional_location: { monthlyFromMinor: 4900 },
    },
    addOnsPublished: true,
  },
  US: {
    currency: "USD",
    locale: "en-US",
    serviceStatus: "pending_regional_launch_gate",
    plans: {
      cloud: { monthlyFromMinor: 7900, mandatorySetupMinor: 0 },
      edge: { monthlyFromMinor: 39900, mandatorySetupMinor: 119900 },
      enterprise: {
        monthlyFromMinor: null,
        mandatorySetupMinor: null,
        customQuote: true,
        implementationCustomQuote: true,
      },
    },
    // Held pending individual approval; never published while USD_ADDONS_APPROVED === false
    addOns: {
      ai_starter: { oneTimeMinor: 1200 },
      ai_growth: { oneTimeMinor: 2900 },
      ai_expansion: { oneTimeMinor: 4900 },
      business_connections: { monthlyFromMinor: 1500, setupQuoted: true },
      additional_channel: { monthlyFromMinor: 1500 },
      additional_location: { monthlyFromMinor: 3900 },
    },
    addOnsPublished: USD_ADDONS_APPROVED,
  },
}

export function minorUnitsToMajor(minor: number): number {
  return minor / 100
}

export function formatMinorPrice(
  minor: number,
  currency: PriceBookCurrency,
  locale: "en-CA" | "en-US"
): string {
  const major = minor / 100
  const formattedNumber = new Intl.NumberFormat(locale, {
    minimumFractionDigits: minor % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(major)

  return currency === "CAD" ? `CAD $${formattedNumber}` : `US$${formattedNumber}`
}
