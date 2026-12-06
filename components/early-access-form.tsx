"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"

export type ProductInterestOption = "Nexus Sense" | "Nexus Bot" | "Both"
export type ParticipationInterestOption = "Closed Beta" | "Referral Partner" | "Both"

export function EarlyAccessForm({
  defaultProduct = "Nexus Sense",
  defaultParticipation = "Closed Beta",
  selectedParticipation,
  title = "Apply for Early Access or Partner Interest",
  subtitle = "Tell us about your business and how you would like to participate. Applications are reviewed by Westside Union; participation is limited and subject to approval.",
}: {
  defaultProduct?: ProductInterestOption
  defaultParticipation?: ParticipationInterestOption
  /** Optional controlled override when user clicks a section CTA */
  selectedParticipation?: ParticipationInterestOption
  title?: string
  subtitle?: string
}) {
  const [formState, setFormState] = useState<"idle" | "loading" | "submitted" | "error">("idle")
  const [formError, setFormError] = useState<string | null>(null)
  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    industry: "",
    countryProvince: "",
    productInterest: defaultProduct as ProductInterestOption,
    participationInterest: defaultParticipation as ParticipationInterestOption,
    intendedApplication: "",
    privacyConsent: false,
    marketingConsent: false,
    modelImprovementConsent: false,
  })

  useEffect(() => {
    if (selectedParticipation) {
      setForm((prev) => ({ ...prev, participationInterest: selectedParticipation }))
    }
  }, [selectedParticipation])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.business.trim() || !form.email.trim()) {
      setFormError("Please enter your name, business name, and business email.")
      setFormState("error")
      return
    }
    if (!form.privacyConsent) {
      setFormError("Please acknowledge the privacy notice so we can review and respond to your application.")
      setFormState("error")
      return
    }

    setFormState("loading")
    setFormError(null)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionType: "Early Access / Partner Application",
          name: form.name.trim(),
          business: form.business.trim(),
          email: form.email.trim(),
          industry: form.industry.trim(),
          city: form.countryProvince.trim(),
          countryProvince: form.countryProvince.trim(),
          package: `${form.productInterest} — ${form.participationInterest}`,
          productInterest: form.productInterest,
          participationInterest: form.participationInterest,
          problem: form.intendedApplication.trim(),
          marketingConsent: form.marketingConsent,
          modelImprovementConsent: form.modelImprovementConsent,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setFormError(data.error ?? "Something went wrong. Please try again.")
        setFormState("error")
      } else {
        setFormState("submitted")
      }
    } catch {
      setFormError("Network error — please check your connection and try again.")
      setFormState("error")
    }
  }

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-28 px-6 md:px-12 lg:px-20 border-t border-black/6 overflow-hidden bg-nx-alt"
    >
      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="text-center mb-10 space-y-3">
          <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-amber-50 text-amber-800 border border-amber-200/80">
            Closed Beta — Applications Open
          </span>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight leading-[1.1] text-nx-ink">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-black/65 max-w-lg mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {formState === "submitted" ? (
          <div className="p-8 rounded-2xl border border-emerald-600/20 bg-emerald-50 text-emerald-900 shadow-sm text-center space-y-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500 mx-auto" />
            <h3 className="text-base font-medium">Application Received</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-emerald-900/80 max-w-md mx-auto">
              Thank you for your interest. Our team at Westside Union will review your submission and follow up if there is a fit for upcoming Closed Beta testing or Partner discussions.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-black/7 p-6 sm:p-8 space-y-5 shadow-sm"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ea-name" className="block text-[11px] tracking-widest text-black/65 mb-2 font-medium uppercase">
                  Name *
                </label>
                <input
                  id="ea-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className="w-full bg-black/2 border border-black/10 rounded-xl px-4 py-3 text-sm text-nx-ink placeholder:text-black/45 focus:outline-none focus:border-black/30 focus:ring-1 focus:ring-black/20 transition-all"
                />
              </div>

              <div>
                <label htmlFor="ea-business" className="block text-[11px] tracking-widest text-black/65 mb-2 font-medium uppercase">
                  Business Name *
                </label>
                <input
                  id="ea-business"
                  name="business"
                  type="text"
                  required
                  value={form.business}
                  onChange={handleChange}
                  placeholder="Acme Operations Ltd."
                  className="w-full bg-black/2 border border-black/10 rounded-xl px-4 py-3 text-sm text-nx-ink placeholder:text-black/45 focus:outline-none focus:border-black/30 focus:ring-1 focus:ring-black/20 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ea-email" className="block text-[11px] tracking-widest text-black/65 mb-2 font-medium uppercase">
                  Business Email *
                </label>
                <input
                  id="ea-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@acme.com"
                  className="w-full bg-black/2 border border-black/10 rounded-xl px-4 py-3 text-sm text-nx-ink placeholder:text-black/45 focus:outline-none focus:border-black/30 focus:ring-1 focus:ring-black/20 transition-all"
                />
              </div>

              <div>
                <label htmlFor="ea-industry" className="block text-[11px] tracking-widest text-black/65 mb-2 font-medium uppercase">
                  Industry
                </label>
                <input
                  id="ea-industry"
                  name="industry"
                  type="text"
                  value={form.industry}
                  onChange={handleChange}
                  placeholder="e.g., Hospitality, Retail, Trades"
                  className="w-full bg-black/2 border border-black/10 rounded-xl px-4 py-3 text-sm text-nx-ink placeholder:text-black/45 focus:outline-none focus:border-black/30 focus:ring-1 focus:ring-black/20 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="ea-location" className="block text-[11px] tracking-widest text-black/65 mb-2 font-medium uppercase">
                  Country / Province
                </label>
                <input
                  id="ea-location"
                  name="countryProvince"
                  type="text"
                  value={form.countryProvince}
                  onChange={handleChange}
                  placeholder="e.g., Canada / ON"
                  className="w-full bg-black/2 border border-black/10 rounded-xl px-4 py-3 text-sm text-nx-ink placeholder:text-black/45 focus:outline-none focus:border-black/30 focus:ring-1 focus:ring-black/20 transition-all"
                />
              </div>

              <div>
                <label htmlFor="ea-product" className="block text-[11px] tracking-widest text-black/65 mb-2 font-medium uppercase">
                  Product Interest
                </label>
                <select
                  id="ea-product"
                  name="productInterest"
                  value={form.productInterest}
                  onChange={handleChange}
                  className="w-full bg-black/2 border border-black/10 rounded-xl px-4 py-3 text-sm text-nx-ink focus:outline-none focus:border-black/30 focus:ring-1 focus:ring-black/20 transition-all"
                >
                  <option value="Nexus Sense">Nexus Sense</option>
                  <option value="Nexus Bot">Nexus Bot</option>
                  <option value="Both">Both</option>
                </select>
              </div>

              <div>
                <label htmlFor="ea-participation" className="block text-[11px] tracking-widest text-black/65 mb-2 font-medium uppercase">
                  Participation Interest
                </label>
                <select
                  id="ea-participation"
                  name="participationInterest"
                  value={form.participationInterest}
                  onChange={handleChange}
                  className="w-full bg-black/2 border border-black/10 rounded-xl px-4 py-3 text-sm text-nx-ink focus:outline-none focus:border-black/30 focus:ring-1 focus:ring-black/20 transition-all"
                >
                  <option value="Closed Beta">Closed Beta</option>
                  <option value="Referral Partner">Referral Partner</option>
                  <option value="Both">Both</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="ea-application" className="block text-[11px] tracking-widest text-black/65 mb-2 font-medium uppercase">
                Brief Description of Intended Application
              </label>
              <textarea
                id="ea-application"
                name="intendedApplication"
                rows={4}
                value={form.intendedApplication}
                onChange={handleChange}
                placeholder="Describe your physical business environment, the workflows you hope to explore, or how you plan to introduce Nexus as a partner."
                className="w-full bg-black/2 border border-black/10 rounded-xl px-4 py-3 text-sm text-nx-ink placeholder:text-black/45 focus:outline-none focus:border-black/30 focus:ring-1 focus:ring-black/20 transition-all"
              />
            </div>

            {/* Privacy Notice & Explicit Opt-In Choices */}
            <div className="p-4 rounded-xl bg-nx-alt border border-black/6 space-y-3">
              <p className="text-[11px] text-black/65 leading-relaxed">
                <strong>Privacy Notice:</strong> Westside Union uses the information you submit solely to evaluate your Closed Beta or Partner inquiry and contact you about your application. Submitted information is <strong>not</strong> automatically used for AI model training. See our{" "}
                <Link href="/privacy" className="underline underline-offset-2 text-nx-ink hover:text-nx-accent">
                  Privacy Policy
                </Link>
                .
              </p>

              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-nx-ink">
                <input
                  type="checkbox"
                  name="privacyConsent"
                  checked={form.privacyConsent}
                  onChange={handleChange}
                  required
                  className="mt-0.5 h-4 w-4 rounded border-black/25 accent-nx-accent shrink-0"
                />
                <span>
                  I agree that Westside Union may review and respond to this application. *
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-black/75">
                <input
                  type="checkbox"
                  name="marketingConsent"
                  checked={form.marketingConsent}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 rounded border-black/25 accent-nx-accent shrink-0"
                />
                <span>
                  <strong>Optional:</strong> Send me occasional product updates and Nexus ecosystem announcements.
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-black/75">
                <input
                  type="checkbox"
                  name="modelImprovementConsent"
                  checked={form.modelImprovementConsent}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 rounded border-black/25 accent-nx-accent shrink-0"
                />
                <span>
                  <strong>Optional:</strong> You may contact me separately about whether my de-identified feedback may be used for future product or model improvement.
                </span>
              </label>
            </div>

            {formState === "error" && formError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                {formError}
              </div>
            )}

            <button
              type="submit"
              disabled={formState === "loading"}
              className="w-full py-3.5 px-6 rounded-xl bg-nx-accent text-nx-accent-text text-xs font-medium tracking-widest uppercase hover:bg-nx-accent-hover disabled:opacity-60 transition-all shadow-sm cursor-pointer"
            >
              {formState === "loading" ? "Submitting Application..." : "Submit Application"}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
