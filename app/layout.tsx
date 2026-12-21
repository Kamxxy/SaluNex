import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Sans, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const title = "SaluNex | Better health starts with the right connection";
const description =
  "Find helpful health information, explore nearby healthcare facilities, and connect with healthcare professionals.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s | SaluNex",
  },
  description,
  applicationName: "SaluNex",
  openGraph: {
    title,
    description,
    siteName: "SaluNex",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#17365c",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${instrumentSans.variable} ${manrope.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
