import type { Metadata } from "next";
import { Manrope, DM_Serif_Display } from "next/font/google";
import { SITE_CONFIG } from "@/data/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-dm-serif",
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.canonicalUrl),
  title: "Dholera Plots | Explore Locations, Sizes & Current Pricing",
  description:
    "Explore plot opportunities in the Dholera region. Request current availability, location details, plot sizes, pricing and documentation from the sales team.",
  alternates: {
    canonical: SITE_CONFIG.canonicalUrl,
  },
  openGraph: {
    title: "Dholera Plots | Explore Locations, Sizes & Current Pricing",
    description:
      "Understand Dholera’s planned infrastructure, explore Adhelai & Pipli focus areas, and request exact plot availability and cost details.",
    type: "website",
    images: [
      {
        url: "/images/hero-dholera.jpg",
        width: 1280,
        height: 720,
        alt: "Illustrative aerial view of a highway corridor crossing flat coastal plains in Gujarat",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSerifDisplay.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
