// ─── Nexus Crew Configuration & Asset-Replacement Interface ──────────────────
// Phase A uses neutral silhouette/placeholder artwork (`imageAssetPath: null`).
// Phase B asset integration: populate `imageAssetPath` (and optional
// `animationAssetPath`) for each character to render finalized Nexus Crew
// astronaut-cat illustrations without modifying component layout.

export interface NexusCrewOutcome {
  label: string
  detail: string
  value: string
  status: string
  tone: "emerald" | "amber" | "ink"
}

export interface NexusCrewMember {
  id: string
  index: string
  roleName: string
  crewTitle: string
  benefitStatement: string
  /** Path under /public (e.g. "/images/crew/executive-support.png"), or null for Phase A placeholder */
  imageAssetPath: string | null
  /** Optional future Lottie/video/animated asset path */
  animationAssetPath?: string | null
  imageAlt: string
  accent: {
    hex: string
    badgeClass: string
    ringClass: string
    softBgClass: string
    dotClass: string
  }
  scenario: {
    channel: string
    ownerRequest: string
    nexusResponse: string
    workflowTitle: string
    workflowSubtitle: string
    approvalStep: string
    requiresApproval: boolean
    outcomes: NexusCrewOutcome[]
  }
}

export const NEXUS_CREW: NexusCrewMember[] = [
  {
    id: "executive-support",
    index: "01",
    roleName: "Executive Support",
    crewTitle: "Mission Commander",
    benefitStatement: "Morning priorities, reminders, and follow-ups organized in one brief.",
    imageAssetPath: "/images/Nexus_Crew_001_Executive_Support.png",
    animationAssetPath: null,
    imageAlt: "Nexus Crew — Executive Support (Mission Commander)",
    accent: {
      hex: "#0071e3",
      badgeClass: "bg-sky-50 text-sky-800 border-sky-200/80",
      ringClass: "ring-sky-500/30 border-sky-500/40",
      softBgClass: "bg-sky-50/70",
      dotClass: "bg-sky-600",
    },
    scenario: {
      channel: "WhatsApp · 7:55 AM",
      ownerRequest: "Nexus, what needs my attention this morning?",
      nexusResponse:
        "Here are 3 morning priorities from your connected calendar, inbox, and opening checklists.",
      workflowTitle: "Morning Priorities & Follow-Ups",
      workflowSubtitle: "Compiled from Calendar, Inbox & Shift Notes",
      approvalStep: "Calendar edits and outbound follow-up messages wait for your 1-tap confirmation.",
      requiresApproval: true,
      outcomes: [
        {
          label: "Supplier delivery confirmation",
          detail: "Invoice #2048 matched to open purchase order",
          value: "9:30 AM",
          status: "Ready",
          tone: "emerald",
        },
        {
          label: "2 priority customer callbacks",
          detail: "Flagged from yesterday’s after-hours voicemails",
          value: "High Priority",
          status: "Needs Review",
          tone: "amber",
        },
        {
          label: "Weekly staff schedule recap",
          detail: "All shifts confirmed across team",
          value: "6 / 6 Staff",
          status: "Synced",
          tone: "ink",
        },
      ],
    },
  },
  {
    id: "customer-care",
    index: "02",
    roleName: "Customer Care",
    crewTitle: "Communications Specialist",
    benefitStatement: "After-hours inquiries answered clearly, with complex requests held for you.",
    imageAssetPath: "/images/Nexus_Crew_002_Customer_Care.png",
    animationAssetPath: null,
    imageAlt: "Nexus Crew — Customer Care (Communications Specialist)",
    accent: {
      hex: "#059669",
      badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
      ringClass: "ring-emerald-500/30 border-emerald-500/40",
      softBgClass: "bg-emerald-50/70",
      dotClass: "bg-emerald-600",
    },
    scenario: {
      channel: "WhatsApp · 8:12 AM",
      ownerRequest: "Did any customer inquiries come in after closing last night?",
      nexusResponse:
        "4 routine questions were answered using your approved hours and booking link; 1 large group request is held for your approval.",
      workflowTitle: "After-Hours Customer Inquiries",
      workflowSubtitle: "Voice Calls, WhatsApp & Web Chat",
      approvalStep: "Custom quotes, exceptions, and group bookings always pause for owner approval.",
      requiresApproval: true,
      outcomes: [
        {
          label: "Hours, parking & service FAQs",
          detail: "Answered using your approved business profile",
          value: "4 Resolved",
          status: "Approved Policy",
          tone: "emerald",
        },
        {
          label: "Appointment booking link shared",
          detail: "Customer selected Friday at 2:00 PM",
          value: "Confirmed",
          status: "Booked",
          tone: "emerald",
        },
        {
          label: "Private group inquiry (18 guests)",
          detail: "Draft reply prepared with your catering options",
          value: "Held",
          tone: "amber",
          status: "1-Tap Approve",
        },
      ],
    },
  },
  {
    id: "marketing",
    index: "03",
    roleName: "Marketing",
    crewTitle: "Creative Explorer",
    benefitStatement: "Weekend promotions and customer updates drafted for your approval.",
    imageAssetPath: "/images/Nexus_Crew_003_Marketing.png",
    animationAssetPath: null,
    imageAlt: "Nexus Crew — Marketing (Creative Explorer)",
    accent: {
      hex: "#d97706",
      badgeClass: "bg-amber-50 text-amber-800 border-amber-200/80",
      ringClass: "ring-amber-500/30 border-amber-500/40",
      softBgClass: "bg-amber-50/70",
      dotClass: "bg-amber-600",
    },
    scenario: {
      channel: "WhatsApp · 10:20 AM",
      ownerRequest: "Prepare our weekend promotion draft for Friday morning.",
      nexusResponse:
        "Social post copy, a promotional summary, and an email draft are ready in your brand tone—waiting for your approval before anything is published.",
      workflowTitle: "Weekend Promotion Prep",
      workflowSubtitle: "Social Channels & Customer Newsletter",
      approvalStep: "Nothing is posted or emailed to customers until you explicitly approve.",
      requiresApproval: true,
      outcomes: [
        {
          label: "Social post & caption draft",
          detail: "Tailored to your weekend offer and hours",
          value: "Draft Ready",
          status: "1-Tap Approve",
          tone: "amber",
        },
        {
          label: "Repeat-customer email note",
          detail: "Prepared for your opted-in customer list",
          value: "Staged",
          status: "Needs Review",
          tone: "amber",
        },
        {
          label: "Suggested publish window",
          detail: "Timed ahead of Thursday evening planning",
          value: "Thu 5:00 PM",
          status: "Queued",
          tone: "ink",
        },
      ],
    },
  },
  {
    id: "sales",
    index: "04",
    roleName: "Sales",
    crewTitle: "Navigation Specialist",
    benefitStatement: "Incoming leads organized and courteous quote follow-ups staged.",
    imageAssetPath: "/images/Nexus_Crew_004_Sales.png",
    animationAssetPath: null,
    imageAlt: "Nexus Crew — Sales (Navigation Specialist)",
    accent: {
      hex: "#4f46e5",
      badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200/80",
      ringClass: "ring-indigo-500/30 border-indigo-500/40",
      softBgClass: "bg-indigo-50/70",
      dotClass: "bg-indigo-600",
    },
    scenario: {
      channel: "SMS · 1:15 PM",
      ownerRequest: "Which open quotes still need a follow-up this week?",
      nexusResponse:
        "3 open estimates passed the 48-hour mark. Courteous check-in messages are drafted and ready for your review.",
      workflowTitle: "Incoming Leads & Quote Follow-Ups",
      workflowSubtitle: "Synced with Estimates, Email & CRM",
      approvalStep: "You review each follow-up message and recipient before it is sent.",
      requiresApproval: true,
      outcomes: [
        {
          label: "Commercial Estimate #104",
          detail: "Sent 3 days ago · Polite check-in drafted",
          value: "CAD $4,200",
          status: "1-Tap Send",
          tone: "amber",
        },
        {
          label: "New website consultation lead",
          detail: "Intake notes summarized for your callback",
          value: "Qualified",
          status: "Ready",
          tone: "emerald",
        },
        {
          label: "Callback reminder · Sarah M.",
          detail: "Added to your afternoon schedule",
          value: "Today 2:00 PM",
          status: "Booked",
          tone: "ink",
        },
      ],
    },
  },
  {
    id: "operations",
    index: "05",
    roleName: "Operations",
    crewTitle: "Systems Engineer",
    benefitStatement: "Daily checklists, shift handoffs, and routine tasks kept on track.",
    imageAssetPath: "/images/Nexus_Crew_005_Operations.png",
    animationAssetPath: null,
    imageAlt: "Nexus Crew — Operations (Systems Engineer)",
    accent: {
      hex: "#0d9488",
      badgeClass: "bg-teal-50 text-teal-800 border-teal-200/80",
      ringClass: "ring-teal-500/30 border-teal-500/40",
      softBgClass: "bg-teal-50/70",
      dotClass: "bg-teal-600",
    },
    scenario: {
      channel: "WhatsApp · 8:30 AM",
      ownerRequest: "Are today’s opening checklists and shift handoffs complete?",
      nexusResponse:
        "The morning opening checklist was completed at 8:15 AM, and 1 packaging restock note was flagged for your review.",
      workflowTitle: "Daily Business Checklists",
      workflowSubtitle: "Opening Routines, SOPs & Shift Handoffs",
      approvalStep: "Vendor reorder requests pause for owner sign-off before dispatch.",
      requiresApproval: true,
      outcomes: [
        {
          label: "Morning opening checklist",
          detail: "Verified by shift lead at 8:15 AM",
          value: "6 / 6 Items",
          status: "Complete",
          tone: "emerald",
        },
        {
          label: "Afternoon shift handoff note",
          detail: "Prep and booking notes shared with team",
          value: "Distributed",
          status: "Synced",
          tone: "ink",
        },
        {
          label: "Packaging inventory check",
          detail: "Below par level · Reorder draft prepared",
          value: "Low Stock",
          status: "Needs Review",
          tone: "amber",
        },
      ],
    },
  },
  {
    id: "reporting-insights",
    index: "06",
    roleName: "Reporting & Insights",
    crewTitle: "Data Scientist",
    benefitStatement: "Clear activity summaries across your business tools and locations.",
    imageAssetPath: "/images/Nexus_Crew_006_Reporting_Insights.png",
    animationAssetPath: null,
    imageAlt: "Nexus Crew — Reporting & Insights (Data Scientist)",
    accent: {
      hex: "#7c3aed",
      badgeClass: "bg-purple-50 text-purple-800 border-purple-200/80",
      ringClass: "ring-purple-500/30 border-purple-500/40",
      softBgClass: "bg-purple-50/70",
      dotClass: "bg-purple-600",
    },
    scenario: {
      channel: "WhatsApp · Friday 4:30 PM",
      ownerRequest: "Summarize this week’s activity across both of our locations.",
      nexusResponse:
        "Here is your weekly rollup compiled from your connected POS, booking calendars, and customer inbox.",
      workflowTitle: "Multi-Location Activity Summary",
      workflowSubtitle: "POS Records, Bookings & Inquiry Logs",
      approvalStep: "Read-only summary compiled from your connected business records.",
      requiresApproval: false,
      outcomes: [
        {
          label: "Location A & B appointments",
          detail: "Reconciled across connected booking calendars",
          value: "142 Total",
          status: "Verified",
          tone: "emerald",
        },
        {
          label: "Customer inquiries answered",
          detail: "Tracked across WhatsApp, SMS & Email",
          value: "98.4%",
          status: "On Time",
          tone: "emerald",
        },
        {
          label: "Items flagged for follow-up",
          detail: "Open quotes and pending callbacks",
          value: "4 Open",
          status: "Summarized",
          tone: "ink",
        },
      ],
    },
  },
  {
    id: "reputation",
    index: "07",
    roleName: "Reputation",
    crewTitle: "Trust Guardian",
    benefitStatement: "Thoughtful review responses drafted for your 1-tap approval.",
    imageAssetPath: "/images/Nexus_Crew_007_Reputation.png",
    animationAssetPath: null,
    imageAlt: "Nexus Crew — Reputation (Trust Guardian)",
    accent: {
      hex: "#e11d48",
      badgeClass: "bg-rose-50 text-rose-800 border-rose-200/80",
      ringClass: "ring-rose-500/30 border-rose-500/40",
      softBgClass: "bg-rose-50/70",
      dotClass: "bg-rose-600",
    },
    scenario: {
      channel: "WhatsApp · 9:10 AM",
      ownerRequest: "Did we get any new Google reviews over the weekend?",
      nexusResponse:
        "Yes—2 new 5-star reviews came in. Warm, personalized replies are drafted and waiting for your approval before posting.",
      workflowTitle: "Customer Review Responses",
      workflowSubtitle: "Google Business Profile & Feedback",
      approvalStep: "Public review replies never post without your explicit approval.",
      requiresApproval: true,
      outcomes: [
        {
          label: "Google Review · “Friendly & reliable!”",
          detail: "Personalized thank-you reply drafted",
          value: "5.0 ★",
          status: "1-Tap Approve",
          tone: "amber",
        },
        {
          label: "Google Review · “Easy to book”",
          detail: "Personalized thank-you reply drafted",
          value: "5.0 ★",
          status: "1-Tap Approve",
          tone: "amber",
        },
        {
          label: "Post-visit feedback check-in",
          detail: "Scheduled for yesterday’s completed visits",
          value: "12 Guests",
          status: "Queued",
          tone: "emerald",
        },
      ],
    },
  },
]
