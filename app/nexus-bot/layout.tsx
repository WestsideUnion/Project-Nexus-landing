import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nexus Bot | Exploring Physical AI for Business (Closed Beta)",
  description:
    "Nexus Bot is currently in Closed Beta — Applications Open. Explore our experimental Physical AI robotics initiative, planned lease and purchase options, and partner program.",
  alternates: {
    canonical: "/nexus-bot",
  },
  openGraph: {
    title: "Nexus Bot | Closed Beta — Applications Open",
    description:
      "Apply for early access to Nexus Bot, an experimental Physical AI and business robotics initiative from Westside Union.",
    url: "/nexus-bot",
    siteName: "Nexus",
    type: "website",
  },
}

export default function NexusBotLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
