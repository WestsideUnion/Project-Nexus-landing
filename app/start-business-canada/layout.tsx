import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "For Founders — Start Your Canadian Business | Westside Union Corp.",
  description:
    "Westside Union Corp. helps new founders in Canada coordinate corporation registration and business banking setup—targeting completion in under 7 business days for eligible straightforward applications.",
  keywords: [
    "Start Business Canada",
    "Canadian corporation registration",
    "business banking setup Canada",
    "incorporate business Canada",
    "Westside Union For Founders",
  ],
  alternates: {
    canonical: "/start-business-canada",
  },
  openGraph: {
    title: "For Founders — Start Your Canadian Business | Westside Union Corp.",
    description:
      "From corporation registration to business banking setup, Westside Union helps new founders establish their Canadian business.",
    url: "/start-business-canada",
    siteName: "Westside Union · Nexus",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "For Founders — Start Your Canadian Business | Westside Union Corp.",
    description:
      "Canadian corporation registration and business banking setup coordination by Westside Union Corp.",
  },
}

export default function StartBusinessCanadaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
