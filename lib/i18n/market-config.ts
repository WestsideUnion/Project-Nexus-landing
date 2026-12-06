/**
 * ============================================================================
 * NEXUS GLOBAL MARKET, LOCALE & REGIONAL CONFIGURATION
 *
 * Supports Canada (CA / CAD / en-CA) and United States (US / USD / en-US)
 * with extensible metadata for future multilingual localization, regional
 * billing, taxation, privacy, hosting, and integration settings.
 *
 * PRICING POLICY:
 * - Canadian (CAD) prices reflect published Nexus plans.
 * - United States (USD) official pricing is NOT auto-converted from CAD and
 *   is NOT invented here; US pricing configurations remain separate and
 *   require explicit commercial approval before publication.
 * ============================================================================
 */

export type MarketCountryCode = "CA" | "US"
export type SupportedCurrencyCode = "CAD" | "USD"
export type SupportedLocale = "en-CA" | "en-US"

export interface RegionOption {
  code: string
  name: string
  defaultTimeZone: string
}

export interface RegionalPricingConfig {
  currency: SupportedCurrencyCode
  /** Whether official commercial pricing is published for this market. */
  isPublished: boolean
  /** Published or illustrative sample monthly baseline for calculator modeling only. */
  sampleMonthlySubscriptionAmount: number | null
  pricingNote: string
}

export interface RegionalComplianceMetadata {
  taxRegimeLabel: string
  privacyFrameworkLabel: string
  dataResidencyRegion: string
  billingProviderRegion: string
}

export interface MarketProfile {
  countryCode: MarketCountryCode
  countryName: string
  defaultLocale: SupportedLocale
  currency: SupportedCurrencyCode
  defaultRegionCode: string
  regions: RegionOption[]
  /**
   * Explicitly hypothetical employer-cost allowance (%) for Simple Mode demos
   * when country/province/state statutory payroll rules are not configured.
   */
  illustrativeEmployerCostAllowancePct: number
  employerCostNote: string
  pricing: RegionalPricingConfig
  compliance: RegionalComplianceMetadata
}

export const MARKET_PROFILES: Record<MarketCountryCode, MarketProfile> = {
  CA: {
    countryCode: "CA",
    countryName: "Canada",
    defaultLocale: "en-CA",
    currency: "CAD",
    defaultRegionCode: "ON",
    regions: [
      { code: "ON", name: "Ontario", defaultTimeZone: "America/Toronto" },
      { code: "BC", name: "British Columbia", defaultTimeZone: "America/Vancouver" },
      { code: "AB", name: "Alberta", defaultTimeZone: "America/Edmonton" },
      { code: "QC", name: "Quebec", defaultTimeZone: "America/Toronto" },
    ],
    illustrativeEmployerCostAllowancePct: 18,
    employerCostNote:
      "Hypothetical 18% employer-cost allowance (illustrating CPP/CPP2, EI, vacation pay, statutory holidays, workers' comp, and benefits—not a universal Canadian statutory rate).",
    pricing: {
      currency: "CAD",
      isPublished: true,
      sampleMonthlySubscriptionAmount: 99,
      pricingNote: "Based on published CAD starter/sample subscription.",
    },
    compliance: {
      taxRegimeLabel: "GST / HST / PST (Province-dependent)",
      privacyFrameworkLabel: "PIPEDA / Provincial Privacy",
      dataResidencyRegion: "ca-central-1 (Canada)",
      billingProviderRegion: "CA-CAD",
    },
  },
  US: {
    countryCode: "US",
    countryName: "United States",
    defaultLocale: "en-US",
    currency: "USD",
    defaultRegionCode: "NY",
    regions: [
      { code: "NY", name: "New York", defaultTimeZone: "America/New_York" },
      { code: "CA", name: "California", defaultTimeZone: "America/Los_Angeles" },
      { code: "TX", name: "Texas", defaultTimeZone: "America/Chicago" },
      { code: "FL", name: "Florida", defaultTimeZone: "America/New_York" },
    ],
    illustrativeEmployerCostAllowancePct: 18,
    employerCostNote:
      "Hypothetical 18% employer-cost allowance (illustrating FICA, FUTA/SUTA, workers' comp, paid leave, and benefits—not a universal US statutory rate).",
    pricing: {
      currency: "USD",
      isPublished: false,
      sampleMonthlySubscriptionAmount: null,
      pricingNote:
        "Official US USD pricing is configured separately and not auto-converted from CAD. Contact Westside Union for USD commercial quotes.",
    },
    compliance: {
      taxRegimeLabel: "State & Local Sales / SaaS Tax (Jurisdiction-dependent)",
      privacyFrameworkLabel: "State Privacy (e.g., CCPA/CPRA where applicable)",
      dataResidencyRegion: "us-east-1 (United States)",
      billingProviderRegion: "US-USD",
    },
  },
}

export function formatLocaleCurrency(
  amount: number,
  currency: SupportedCurrencyCode,
  locale: SupportedLocale,
  options?: { maximumFractionDigits?: number; minimumFractionDigits?: number }
): string {
  const maxDigits = options?.maximumFractionDigits ?? 0
  const minDigits = options?.minimumFractionDigits ?? 0
  const formatted = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    currencyDisplay: "code",
    minimumFractionDigits: minDigits,
    maximumFractionDigits: maxDigits,
  }).format(amount)
  return formatted
}

export function formatLocaleNumber(
  value: number,
  locale: SupportedLocale,
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat(locale, options).format(value)
}

export function formatLocaleDateTime(
  date: Date | number | string,
  locale: SupportedLocale,
  timeZone: string
): string {
  const d = typeof date === "string" || typeof date === "number" ? new Date(date) : date
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(d)
}

export interface PostalAddressInput {
  street: string
  city: string
  regionCode: string
  postalOrZip: string
  countryCode: MarketCountryCode
}

export function formatLocaleAddress(addr: PostalAddressInput): string {
  const countryLabel = MARKET_PROFILES[addr.countryCode].countryName
  return `${addr.street}, ${addr.city}, ${addr.regionCode} ${addr.postalOrZip}, ${countryLabel}`
}
