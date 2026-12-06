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

import {
  NEXUS_PRICE_BOOK_V1_1,
  formatMinorPrice,
  minorUnitsToMajor,
} from "@/lib/price-book"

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
      isPublished: true,
      sampleMonthlySubscriptionAmount: minorUnitsToMajor(
        NEXUS_PRICE_BOOK_V1_1.US.plans.cloud.monthlyFromMinor ?? 7900
      ),
      pricingNote:
        "Reflects planned introductory US$79/month Nexus Cloud pricing from Price Book v1.1. Regional billing and service launch remain pending approval.",
    },
    compliance: {
      taxRegimeLabel: "State & Local Sales / SaaS Tax (Jurisdiction-dependent)",
      privacyFrameworkLabel: "State Privacy (e.g., CCPA/CPRA where applicable)",
      dataResidencyRegion: "us-east-1 (United States)",
      billingProviderRegion: "US-USD",
    },
  },
}

export interface RegionalPackageTierPrice {
  isApproved: boolean
  currency: SupportedCurrencyCode
  monthlyAmount: number | null
  annualMonthlyAmount: number | null
  setupFeeAmount: number | null
  priceDisplay: string
  priceSubtext: string
  setupLabel: string
  annualQuoteOnly?: boolean
}

export interface RegionalPackagePricingSet {
  currency: SupportedCurrencyCode
  isCommerciallyAvailable: boolean
  disclosure: string
  availabilityNotice?: string
  addOnsPublished: boolean
  cloud: RegionalPackageTierPrice
  edge: RegionalPackageTierPrice
  enterprise: RegionalPackageTierPrice
}

const SHARED_PRICING_DISCLOSURE =
  "Prices are shown in CAD for Canada or USD for the United States and exclude applicable taxes. Availability and service scope vary by location. Additional integrations, communication usage and implementation services may have separate charges."

/**
 * Separate CAD and USD package pricing records derived from `NEXUS_PRICE_BOOK_V1_1`.
 * Never auto-converts CAD prices into USD.
 */
export const REGIONAL_PACKAGE_PRICING: Record<
  MarketCountryCode,
  RegionalPackagePricingSet
> = {
  CA: {
    currency: "CAD",
    isCommerciallyAvailable: true,
    disclosure: SHARED_PRICING_DISCLOSURE,
    addOnsPublished: NEXUS_PRICE_BOOK_V1_1.CA.addOnsPublished,
    cloud: {
      isApproved: true,
      currency: "CAD",
      monthlyAmount: minorUnitsToMajor(
        NEXUS_PRICE_BOOK_V1_1.CA.plans.cloud.monthlyFromMinor ?? 9900
      ),
      annualMonthlyAmount: 99,
      setupFeeAmount: 0,
      priceDisplay: formatMinorPrice(
        NEXUS_PRICE_BOOK_V1_1.CA.plans.cloud.monthlyFromMinor ?? 9900,
        "CAD",
        "en-CA"
      ),
      priceSubtext: "/month",
      setupLabel: "No mandatory setup fee · Standard onboarding included",
    },
    edge: {
      isApproved: true,
      currency: "CAD",
      monthlyAmount: minorUnitsToMajor(
        NEXUS_PRICE_BOOK_V1_1.CA.plans.edge.monthlyFromMinor ?? 49900
      ),
      annualMonthlyAmount: 499,
      setupFeeAmount: minorUnitsToMajor(
        NEXUS_PRICE_BOOK_V1_1.CA.plans.edge.mandatorySetupMinor ?? 149900
      ),
      priceDisplay: `From ${formatMinorPrice(
        NEXUS_PRICE_BOOK_V1_1.CA.plans.edge.monthlyFromMinor ?? 49900,
        "CAD",
        "en-CA"
      )}`,
      priceSubtext: "/month",
      setupLabel: `${formatMinorPrice(
        NEXUS_PRICE_BOOK_V1_1.CA.plans.edge.mandatorySetupMinor ?? 149900,
        "CAD",
        "en-CA"
      )} one-time setup · 12-month agreement`,
    },
    enterprise: {
      isApproved: true,
      currency: "CAD",
      monthlyAmount: null,
      annualMonthlyAmount: null,
      setupFeeAmount: null,
      priceDisplay: "Custom quote",
      priceSubtext: "Scoped to your organization",
      setupLabel: "Mandatory one-time implementation fee, quoted separately",
    },
  },
  US: {
    currency: "USD",
    isCommerciallyAvailable: false,
    disclosure: SHARED_PRICING_DISCLOSURE,
    availabilityNotice:
      "US pricing reflects our planned introductory offer (Price Book v1.1). Public US availability, billing, tax treatment, and service commitments remain pending launch approval.",
    addOnsPublished: NEXUS_PRICE_BOOK_V1_1.US.addOnsPublished,
    cloud: {
      isApproved: true,
      currency: "USD",
      monthlyAmount: minorUnitsToMajor(
        NEXUS_PRICE_BOOK_V1_1.US.plans.cloud.monthlyFromMinor ?? 7900
      ),
      annualMonthlyAmount: null,
      annualQuoteOnly: true,
      setupFeeAmount: 0,
      priceDisplay: formatMinorPrice(
        NEXUS_PRICE_BOOK_V1_1.US.plans.cloud.monthlyFromMinor ?? 7900,
        "USD",
        "en-US"
      ),
      priceSubtext: "/month",
      setupLabel: "No mandatory setup fee · Standard onboarding included",
    },
    edge: {
      isApproved: true,
      currency: "USD",
      monthlyAmount: minorUnitsToMajor(
        NEXUS_PRICE_BOOK_V1_1.US.plans.edge.monthlyFromMinor ?? 39900
      ),
      annualMonthlyAmount: null,
      annualQuoteOnly: true,
      setupFeeAmount: minorUnitsToMajor(
        NEXUS_PRICE_BOOK_V1_1.US.plans.edge.mandatorySetupMinor ?? 119900
      ),
      priceDisplay: `From ${formatMinorPrice(
        NEXUS_PRICE_BOOK_V1_1.US.plans.edge.monthlyFromMinor ?? 39900,
        "USD",
        "en-US"
      )}`,
      priceSubtext: "/month",
      setupLabel: `${formatMinorPrice(
        NEXUS_PRICE_BOOK_V1_1.US.plans.edge.mandatorySetupMinor ?? 119900,
        "USD",
        "en-US"
      )} one-time setup · pending US launch approval`,
    },
    enterprise: {
      isApproved: true,
      currency: "USD",
      monthlyAmount: null,
      annualMonthlyAmount: null,
      setupFeeAmount: null,
      priceDisplay: "Custom quote",
      priceSubtext: "Scoped to your organization",
      setupLabel: "Mandatory one-time implementation fee, quoted separately",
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
  const sign = amount < 0 ? "-" : ""
  const formattedNumber = new Intl.NumberFormat(locale, {
    minimumFractionDigits: minDigits,
    maximumFractionDigits: maxDigits,
  }).format(Math.abs(amount))
  const prefix = currency === "CAD" ? "CAD $" : "US$"
  return `${sign}${prefix}${formattedNumber}`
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
