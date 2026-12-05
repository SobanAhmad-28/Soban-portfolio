import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader, Poppins } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { personalInfo } from "@/data/personal";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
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
      className={`${jetbrainsMono.variable} ${newsreader.variable} ${poppins.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-accent focus:text-white focus:px-4 focus:py-2 focus:text-sm"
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
