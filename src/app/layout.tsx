import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { BUSINESS } from "@/lib/constants";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: `${BUSINESS.name} — ${BUSINESS.tagline}`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    "Royal Mumtaz Tour & Travel provides flight ticketing, Oman & UAE visa assistance, hotel reservations, tour packages across Oman, Kerala and beyond, airport transfers, Umrah & Hajj travel assistance, and travel insurance.",
  keywords: [
    "Royal Mumtaz Tour & Travel",
    "Oman travel agency",
    "Kerala tour packages",
    "Oman visa assistance",
    "UAE visa assistance",
    "flight ticketing Oman Kerala",
    "Umrah travel assistance",
    "airport transfers Oman",
  ],
  openGraph: {
    title: BUSINESS.name,
    description: BUSINESS.tagline,
    type: "website",
    locale: "en_US",
    siteName: BUSINESS.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased bg-ivory text-charcoal min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
