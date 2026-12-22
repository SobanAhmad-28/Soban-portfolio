import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";
import DotGrid from "@/components/ui/DotGrid";
import MobileCta from "@/components/ui/MobileCta";
import { personalInfo } from "@/data/personal";
import "./globals.css";

const archivo = Geist({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const manrope = Geist({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = Geist_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://soban-ahmad.is-a.dev"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Soban Ahmad — AI/ML & Data Science",
    template: "%s | Soban Ahmad",
  },
  description:
    "Soban Ahmad — B.Tech CSE student in Bhopal and ML Intern at SaiKet. Customer churn prediction with a live demo, loan approval model and clustering project, with measured results.",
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
  // OG/Twitter images come from the file-based src/app/opengraph-image.png
  // (1200x630, black + lime, name + role + one real result) — Next.js
  // serves it as /opengraph-image.png and includes it automatically.
  openGraph: {
    title: `${personalInfo.firstName} ${personalInfo.lastName} — Portfolio`,
    description: personalInfo.tagline,
    url: "https://soban-ahmad.is-a.dev",
    siteName: `${personalInfo.firstName} ${personalInfo.lastName} Portfolio`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.firstName} ${personalInfo.lastName} — Portfolio`,
    description: personalInfo.tagline,
  },
};

// Person schema: ties the name, profiles and university to one person for
// search. Rendered as JSON-LD from this Server Component (the Metadata API
// has no JSON-LD field). `<` is escaped after stringify, per the XSS-safe
// serialisation pattern.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://soban-ahmad.is-a.dev/#person",
  name: `${personalInfo.firstName} ${personalInfo.lastName}`,
  url: "https://soban-ahmad.is-a.dev/",
  jobTitle: "Machine Learning Intern",
  description: personalInfo.tagline,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bhopal",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Bhabha University Bhopal",
  },
  sameAs: [personalInfo.githubUrl, personalInfo.linkedinUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${manrope.variable} ${ibmPlexMono.variable} ${instrumentSerif.variable} ${caveat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('soban-theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div className="grain-overlay" aria-hidden="true" />
        <DotGrid />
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
        <MobileCta />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
