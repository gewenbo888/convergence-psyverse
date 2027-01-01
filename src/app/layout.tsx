import type { Metadata } from "next";
import { IBM_Plex_Serif, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import { ConvProvider } from "@/lib/providers";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import "./globals.css";

const plexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  variable: "--font-plex-serif",
  weight: ["300", "400", "500"],
  display: "swap",
});
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://convergence.psyverse.fun"),
  title: "Convergence Atlas — convergent evolution across life, systems, and intelligence | 趋同图谱",
  description:
    "An atlas of convergent evolution. Same problem, same solution, independently. Eyes evolved 40+ times. Wings 4 times. The atlas extends past biology — into engineered systems, AI architectures, and human invention.",
  keywords: [
    "convergent evolution",
    "convergence atlas",
    "parallel evolution",
    "analogous structures",
    "eye evolution",
    "wing evolution",
    "echolocation convergence",
    "biology technology parallels",
    "趋同演化",
    "趋同进化",
    "独立起源",
    "Psyverse",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
    types: { "text/plain": "/llms.txt" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Convergence Atlas · 趋同图谱" }],
    title: "Convergence Atlas — same problem, same solution, independently",
    description:
      "An atlas of how evolution finds the same answer twice. Or forty times.",
    url: "https://convergence.psyverse.fun/",
    siteName: "Convergence Atlas",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Convergence Atlas — same problem, same solution, independently.",
    description: "Eyes evolved 40+ times. Wings 4. Photosynthesis once.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0F1117" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Convergence Atlas — 趋同图谱",
    url: "https://convergence.psyverse.fun/",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    inLanguage: ["en", "zh-CN"],
    description:
      "An atlas of convergent evolution across biological lineages, engineered systems, AI architectures, and human invention.",
    author: {
      "@type": "Person",
      name: "Gewenbo",
      url: "https://psyverse.fun",
      sameAs: ["https://psyverse.fun/payment", "https://psyverse.fun/pay"],
    },
    isPartOf: { "@type": "WebSite", name: "Psyverse", url: "https://psyverse.fun/" },
    relatedLink: [
      "https://bluefruit.psyverse.fun/",
      "https://ai-for-money.psyverse.fun/",
      "https://potential.psyverse.fun/",
      "https://sovereignty.psyverse.fun/",
      "https://meaning.psyverse.fun/",
      "https://platforms.psyverse.fun/",
      "https://psyverse-os.psyverse.fun/",
      "https://genesis.psyverse.fun/",
      "https://aha.psyverse.fun/",
      "https://architect.psyverse.fun/",
      "https://chainmind.psyverse.fun/",
      "https://ideaspace.psyverse.fun/",
      "https://ledger.psyverse.fun/",
      "https://litho.psyverse.fun/",
      "https://sovereign-ai.psyverse.fun/",
      "https://sovereign-ai.psyverse.fun/sample",
      "https://psyverse.fun/atlas",
      "https://psyverse.fun/pay?src=convergence-psyverse",
      "https://psyverse.fun/pay?src=convergence-psyverse&sku=sovereign-ai",
      "https://psyverse.fun/payment?src=convergence-psyverse",
      "https://psyverse.fun/payment.json",
    ],
  };

  return (
    <html lang="en" className={`${plexSerif.variable} ${plexSans.variable} ${plexMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ConvProvider>
          <Nav />
          {children}
          <Footer />
        </ConvProvider>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
