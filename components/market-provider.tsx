"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import {
  MARKET_PROFILES,
  MarketCountryCode,
  MarketProfile,
  REGIONAL_PACKAGE_PRICING,
  RegionalPackagePricingSet,
} from "@/lib/i18n/market-config"

interface MarketContextValue {
  countryCode: MarketCountryCode
  regionCode: string
  market: MarketProfile
  regionalPricing: RegionalPackagePricingSet
  setCountryCode: (code: MarketCountryCode) => void
  setRegionCode: (code: string) => void
}

const STORAGE_KEY = "nexus_selected_market_v1"

const MarketContext = createContext<MarketContextValue | null>(null)

export function MarketProvider({ children }: { children: React.ReactNode }) {
  const [countryCode, setCountryCodeState] = useState<MarketCountryCode>("CA")
  const [regionCode, setRegionCodeState] = useState<string>(
    MARKET_PROFILES.CA.defaultRegionCode
  )

  // Restore explicit user selection from localStorage (never inferred from IP)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as {
        countryCode?: MarketCountryCode
        regionCode?: string
      }
      if (parsed.countryCode === "CA" || parsed.countryCode === "US") {
        const profile = MARKET_PROFILES[parsed.countryCode]
        const validRegion = profile.regions.some((r) => r.code === parsed.regionCode)
          ? (parsed.regionCode as string)
          : profile.defaultRegionCode
        setCountryCodeState(parsed.countryCode)
        setRegionCodeState(validRegion)
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  const persist = (nextCountry: MarketCountryCode, nextRegion: string) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ countryCode: nextCountry, regionCode: nextRegion })
      )
    } catch {
      // Ignore storage errors
    }
  }

  const setCountryCode = (nextCountry: MarketCountryCode) => {
    const nextRegion = MARKET_PROFILES[nextCountry].defaultRegionCode
    setCountryCodeState(nextCountry)
    setRegionCodeState(nextRegion)
    persist(nextCountry, nextRegion)
  }

  const setRegionCode = (nextRegion: string) => {
    setRegionCodeState(nextRegion)
    persist(countryCode, nextRegion)
  }

  const market = MARKET_PROFILES[countryCode]
  const regionalPricing = REGIONAL_PACKAGE_PRICING[countryCode]

  return (
    <MarketContext.Provider
      value={{
        countryCode,
        regionCode,
        market,
        regionalPricing,
        setCountryCode,
        setRegionCode,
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
      market: MARKET_PROFILES.CA,
      regionalPricing: REGIONAL_PACKAGE_PRICING.CA,
      setCountryCode: () => {},
      setRegionCode: () => {},
    }
  }
  return ctx
}
