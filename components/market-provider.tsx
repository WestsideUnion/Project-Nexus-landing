"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import {
  MARKET_PROFILES,
  MarketCountryCode,
  MarketProfile,
  REGIONAL_PACKAGE_PRICING,
  RegionalPackagePricingSet,
} from "@/lib/i18n/market-config"
import type { DemoIndustryId } from "@/lib/business-impact"

interface MarketContextValue {
  countryCode: MarketCountryCode
  regionCode: string
  industryId: DemoIndustryId
  market: MarketProfile
  regionalPricing: RegionalPackagePricingSet
  setCountryCode: (code: MarketCountryCode) => void
  setRegionCode: (code: string) => void
  setIndustryId: (id: DemoIndustryId) => void
}

const STORAGE_KEY = "nexus_selected_market_v1"

const MarketContext = createContext<MarketContextValue | null>(null)

export function MarketProvider({ children }: { children: React.ReactNode }) {
  const [countryCode, setCountryCodeState] = useState<MarketCountryCode>("CA")
  const [regionCode, setRegionCodeState] = useState<string>(
    MARKET_PROFILES.CA.defaultRegionCode
  )
  const [industryId, setIndustryIdState] = useState<DemoIndustryId>("restaurant")

  // Restore explicit user selection from localStorage (never inferred from IP)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as {
        countryCode?: MarketCountryCode
        regionCode?: string
        industryId?: DemoIndustryId
      }
      if (parsed.countryCode === "CA" || parsed.countryCode === "US") {
        const profile = MARKET_PROFILES[parsed.countryCode]
        const validRegion = profile.regions.some((r) => r.code === parsed.regionCode)
          ? (parsed.regionCode as string)
          : profile.defaultRegionCode
        setCountryCodeState(parsed.countryCode)
        setRegionCodeState(validRegion)
      }
      if (
        parsed.industryId === "restaurant" ||
        parsed.industryId === "retail" ||
        parsed.industryId === "professional"
      ) {
        setIndustryIdState(parsed.industryId)
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  const persist = (
    nextCountry: MarketCountryCode,
    nextRegion: string,
    nextIndustry: DemoIndustryId
  ) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          countryCode: nextCountry,
          regionCode: nextRegion,
          industryId: nextIndustry,
        })
      )
    } catch {
      // Ignore storage errors
    }
  }

  const setCountryCode = (nextCountry: MarketCountryCode) => {
    const nextRegion = MARKET_PROFILES[nextCountry].defaultRegionCode
    setCountryCodeState(nextCountry)
    setRegionCodeState(nextRegion)
    persist(nextCountry, nextRegion, industryId)
  }

  const setRegionCode = (nextRegion: string) => {
    setRegionCodeState(nextRegion)
    persist(countryCode, nextRegion, industryId)
  }

  const setIndustryId = (nextIndustry: DemoIndustryId) => {
    setIndustryIdState(nextIndustry)
    persist(countryCode, regionCode, nextIndustry)
  }

  const market = MARKET_PROFILES[countryCode]
  const regionalPricing = REGIONAL_PACKAGE_PRICING[countryCode]

  return (
    <MarketContext.Provider
      value={{
        countryCode,
        regionCode,
        industryId,
        market,
        regionalPricing,
        setCountryCode,
        setRegionCode,
        setIndustryId,
      }}
    >
      {children}
    </MarketContext.Provider>
  )
}

export function useMarket(): MarketContextValue {
  const ctx = useContext(MarketContext)
  if (!ctx) {
    return {
      countryCode: "CA",
      regionCode: MARKET_PROFILES.CA.defaultRegionCode,
      industryId: "restaurant",
      market: MARKET_PROFILES.CA,
      regionalPricing: REGIONAL_PACKAGE_PRICING.CA,
      setCountryCode: () => {},
      setRegionCode: () => {},
      setIndustryId: () => {},
    }
  }
  return ctx
}
