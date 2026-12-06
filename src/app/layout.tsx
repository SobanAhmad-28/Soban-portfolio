import type { Metadata } from "next";
import { Archivo, Manrope, IBM_Plex_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Preloader from "@/components/ui/preloader";
import CursorSpotlight from "@/components/ui/cursor-spotlight";
import { personalInfo } from "@/data/personal";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  weight: ["700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://soban-portfolio-seven.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: `${personalInfo.firstName} ${personalInfo.lastName} — AI/ML & Data Science`,
  description: `${personalInfo.tagline}. ${personalInfo.degree} at ${personalInfo.university}. Exploring AI/ML and Data Science.`,
  keywords: [
    "portfolio",
    "computer science",
    "AI",
    "machine learning",
    "data science",
    "student",
    personalInfo.firstName,
    personalInfo.lastName,
  ],
  openGraph: {
    title: `${personalInfo.firstName} ${personalInfo.lastName} — Portfolio`,
    description: personalInfo.tagline,
    url: "https://soban-portfolio-seven.vercel.app",
    siteName: `${personalInfo.firstName} ${personalInfo.lastName} Portfolio`,
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${personalInfo.firstName} ${personalInfo.lastName} — Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.firstName} ${personalInfo.lastName} — Portfolio`,
    description: personalInfo.tagline,
    images: ["/og-image.jpg"],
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
      className={`${archivo.variable} ${manrope.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="grain-overlay" aria-hidden="true" />
        <CursorSpotlight />
        <Preloader />
        <SmoothScroll />
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-primary focus:text-surface focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
