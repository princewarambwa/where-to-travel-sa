import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  axes: ["opsz"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://where-to-travel.co.za"),
  title: {
    default: "Where to Travel SA — South Africa, by people who live here",
    template: "%s · Where to Travel SA",
  },
  description:
    "Honest, local guides to Cape Town, Durban, Johannesburg & Pretoria. Maps, itineraries, neighbourhood safety, and where locals actually eat — written by South Africans, not algorithms.",
  openGraph: {
    title: "Where to Travel SA",
    description: "South Africa, by people who live here.",
    type: "website",
    locale: "en_ZA",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${mono.variable}`}
    >
      <body className="font-sans antialiased">
        <RevealOnScroll />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
