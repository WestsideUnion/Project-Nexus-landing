// ─── Configurable Physical AI Program & Commercial Model Terms ───────────────
// Central configuration for Nexus Sense and Nexus Bot status, planned
// lease/purchase options, Closed Beta program, Partner program, and FAQs.
// Update values here without redesigning page layouts.

export const PHYSICAL_AI_STATUS = {
  badgeLabel: "Closed Beta — Applications Open",
  shortBadgeLabel: "Closed Beta",
  primaryCtaLabel: "Apply for Early Access",
  disclaimers: [
    "Products remain in active development; public commercial launch has not yet occurred.",
    "Participation is limited and subject to review and approval.",
    "Prototype testing does not imply completed certifications, validated performance, or production readiness.",
  ],
} as const

export const OWNERSHIP_OPTIONS = {
  heading: "Flexible Ownership. One Connected Ecosystem.",
  subheading:
    "When Nexus Sense and Nexus Bot move beyond Closed Beta toward commercial availability, we plan to offer two hardware arrangements—both designed to pair with an eligible Nexus Edge or Nexus Enterprise subscription.",
  lease: {
    label: "Option A",
    title: "Hardware Leasing",
    badge: "Planned Commercial Option",
    bullets: [
      "Minimum initial term: 24 months.",
      "Nexus retains ownership of the equipment during the lease.",
      "Customers may request a buyout under the applicable agreement.",
      "Equipment maintenance, servicing, damage, early termination, returns, and buyout pricing will be determined by contract.",
    ],
  },
  purchase: {
    label: "Option B",
    title: "Hardware Purchase",
    badge: "Planned Commercial Option",
    bullets: [
      "Customers may purchase equipment outright when commercially available.",
      "Purchasing hardware does not automatically include perpetual access to Nexus software, cloud services, integrations, or AI features.",
      "Software subscriptions, support, and maintenance arrangements remain subject to separate terms.",
    ],
  },
  eligibilityNote:
    "Connected Nexus Sense and Nexus Bot deployments are planned to require an eligible Nexus Edge or Nexus Enterprise subscription. Nexus Cloud alone does not include connected hardware deployment. All beta, leasing, hardware purchase, and partner compensation agreements will be finalized separately before commercial activation.",
} as const

export const CLOSED_BETA_PROGRAM = {
  tag: "CLOSED BETA PROGRAM",
  heading: "Help Shape the Future of Physical AI.",
  intro:
    "Nexus Sense and Nexus Bot are entering a limited testing phase with selected businesses. We're inviting early partners to explore practical applications, share real-world feedback, and help us refine how physical AI supports business operations.",
  ctaLabel: "Apply for Closed Beta",
  benefits: [
    {
      title: "Early Technology Access",
      desc: "Explore selected Nexus prototypes through an approved, supervised testing arrangement.",
    },
    {
      title: "Beta Partner Benefits",
      desc: "Eligible participants may receive discounted testing access under agreed terms.",
    },
    {
      title: "Direct Development Feedback",
      desc: "Work with the Nexus team to identify practical applications, report limitations, and contribute to product refinement.",
    },
  ],
  caveat:
    "Participation is limited and subject to approval. Acceptance does not guarantee unrestricted access or particular product capabilities.",
} as const

export const PARTNER_PROGRAM = {
  tag: "NEXUS PARTNER PROGRAM",
  heading: "Grow with Nexus.",
  copy:
    "We're developing a partner program for businesses and individuals who want to introduce Nexus to others. Approved partners may qualify for recurring referral commissions on eligible customer subscriptions, subject to a separate agreement.",
  ctaLabel: "Register Partner Interest",
  distinctions: [
    {
      role: "Beta Participants",
      desc: "Contribute to supervised product testing and real-world feedback.",
    },
    {
      role: "Referral Partners",
      desc: "Introduce qualifying paying customers to the Nexus ecosystem.",
    },
    {
      role: "Dual Participation",
      desc: "Applicants may apply to join both programs where eligible.",
    },
  ],
  note:
    "Partner eligibility, commission structure, and payment terms are governed by a separate written agreement. No commissions, equity, royalties, or income are guaranteed.",
} as const

export interface PhysicalAiFaq {
  id: string
  question: string
  answer: string
}

export const NEXUS_SENSE_FAQS: PhysicalAiFaq[] = [
  {
    id: "sense-status",
    question: "Is Nexus Sense commercially available today?",
    answer:
      "No. Nexus Sense is currently in Closed Beta — Applications Open. It remains in active development, public commercial launch has not occurred, and prototype testing does not imply completed certifications or production readiness.",
  },
  {
    id: "sense-lease-vs-buy",
    question: "How will hardware leasing and purchasing work?",
    answer:
      "When commercially available, we plan to offer both Hardware Leasing (24-month minimum initial term, with Nexus retaining ownership during the lease and buyout requests governed by contract) and outright Hardware Purchase (which does not automatically include perpetual access to Nexus software, cloud services, or AI features). Specific pricing and contract terms will be finalized separately.",
  },
  {
    id: "sense-subscription",
    question: "Which Nexus subscription is planned for Nexus Sense?",
    answer:
      "Connected Nexus Sense deployments are planned to require an eligible Nexus Edge or Nexus Enterprise subscription. Nexus Cloud alone does not qualify for connected hardware deployment.",
  },
  {
    id: "sense-privacy",
    question: "How is sensor or workplace data handled?",
    answer:
      "Nexus does not automatically collect or retain camera, voice, or sensor recordings without an approved data policy, and submitted application details are never automatically used for AI model training.",
  },
]

export const NEXUS_BOT_FAQS: PhysicalAiFaq[] = [
  {
    id: "bot-status",
    question: "Is Nexus Bot ready for unrestricted commercial deployment?",
    answer:
      "No. Nexus Bot is an experimental development project currently in Closed Beta — Applications Open. Participation is limited and subject to approval, and prototype testing does not imply completed safety certifications, autonomous task guarantees, or production readiness.",
  },
  {
    id: "bot-lease-vs-buy",
    question: "Will Nexus Bot be available to lease or buy?",
    answer:
      "Our planned commercial model includes both Hardware Leasing (24-month minimum initial term, with maintenance, servicing, damage, returns, and buyout terms set by contract) and outright Hardware Purchase (where software, cloud services, and support remain subject to separate terms).",
  },
  {
    id: "bot-subscription",
    question: "Does Nexus Bot require a Nexus software plan?",
    answer:
      "Yes. Connected Nexus Bot deployments are planned to pair with an eligible Nexus Edge or Nexus Enterprise subscription. Hardware purchase alone does not include perpetual access to Nexus software or AI services.",
  },
  {
    id: "bot-partner",
    question: "Can I apply for both Closed Beta and the Referral Partner program?",
    answer:
      "Yes. Beta participants contribute to product testing and feedback, while referral partners introduce qualifying paying customers under a separate agreement. You can select either or both in the application form below.",
  },
]
