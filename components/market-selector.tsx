"use client"

import React from "react"
import { Globe } from "lucide-react"
import { MARKET_PROFILES, MarketCountryCode } from "@/lib/i18n/market-config"
import { useMarket } from "@/components/market-provider"

interface MarketSelectorProps {
  showRegionSelect?: boolean
  className?: string
}

export function MarketSelector({
  showRegionSelect = true,
  className = "",
}: MarketSelectorProps) {
  const { countryCode, regionCode, market, setCountryCode, setRegionCode } =
    useMarket()

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white border border-black/8 shadow-2xs ${className}`}
    >
      <span className="inline-flex items-center gap-1.5 px-2 text-[10px] font-mono uppercase tracking-wider text-black/50">
        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Market</span>
      </span>
      {(["CA", "US"] as MarketCountryCode[]).map((code) => {
        const profile = MARKET_PROFILES[code]
        const isSelected = countryCode === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => setCountryCode(code)}
            aria-pressed={isSelected}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
              isSelected
                ? "bg-nx-ink text-white"
                : "text-black/60 hover:text-nx-ink hover:bg-nx-alt"
            }`}
          >
            {profile.countryName} ({profile.currency})
          </button>
        )
      })}
      {showRegionSelect && (
        <select
          aria-label="Select province or state"
          value={regionCode}
          onChange={(e) => setRegionCode(e.target.value)}
          className="px-2 py-1 rounded-lg bg-nx-alt border border-black/8 text-[11px] text-nx-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-nx-accent cursor-pointer"
        >
          {market.regions.map((r) => (
            <option key={r.code} value={r.code}>
              {r.name}
            </option>
          ))}
        </select>
      )}
    </div>
  )
}
