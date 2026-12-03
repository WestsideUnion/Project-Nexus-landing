import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nexus Sense | Intelligent Sensing for Connected Business (Closed Beta)",
  description:
    "Nexus Sense is currently in Closed Beta — Applications Open. Explore our upcoming connected sensing product family, planned lease and purchase options, and partner program.",
  alternates: {
    canonical: "/nexus-sense",
  },
  openGraph: {
    title: "Nexus Sense | Closed Beta — Applications Open",
    description:
      "Apply for early access to Nexus Sense, an upcoming connected sensing family designed to pair with eligible Nexus Edge or Nexus Enterprise subscriptions.",
    url: "/nexus-sense",
    siteName: "Nexus",
    type: "website",
  },
}

export default function NexusSenseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
