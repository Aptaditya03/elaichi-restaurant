import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Elaichi Pure Veg | Premium Vegetarian Fine Dining in Baner, Pune",
  description:
    "Experience aesthetic ambience and pure veg delights at Elaichi Pure Veg. Premium vegetarian fine dining restaurant in Baner, Pune. Specializing in North Indian, Chinese, Continental & Biryani.",
  keywords:
    "pure vegetarian restaurant pune, fine dining baner pune, best vegetarian restaurant baner, north indian restaurant pune, elaichi pure veg, vegetarian dining pashan link road",
  openGraph: {
    title: "Elaichi Pure Veg | Premium Vegetarian Fine Dining",
    description: "Aesthetic ambience meets pure veg delights!",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
