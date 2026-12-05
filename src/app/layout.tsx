import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Sora } from "next/font/google";
import type { ReactNode } from "react";

import { AnchorScroll } from "@/components/providers/anchor-scroll";
import { MotionProvider } from "@/components/providers/motion-provider";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { site, siteUrl } from "@/content/site";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Preloaded with the others (only ~10KB per weight) so all three families swap in
// together — one relayout of the page instead of a second, late one for the labels.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.seo.title,
  description: site.seo.description,
  applicationName: `${site.name} — Portfolio`,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  category: "technology",
  keywords: [
    "Mohit Dutta",
    "AI Engineer",
    "AI/ML Engineer",
    "MCA AIML Student",
    "AI Researcher",
    "Patent Inventor",
    "Indian Patent 52/2025",
    "Generative AI Engineer",
    "Agentic AI",
    "Multi-Agent Systems",
    "Computer Vision",
    "YOLOv8",
    "ANPR",
    "Edge AI",
    "ESP32 BLE",
    "LLM",
    "RAG",
    "Model Context Protocol",
    "MCP",
    "LangGraph",
    "LangChain",
    "n8n",
    "Enterprise AI",
    "AI Automation",
    "Chandigarh",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    firstName: "Mohit",
    lastName: "Dutta",
    url: "/",
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f3ee",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[2px] focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-paper"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <RevealObserver />
        <AnchorScroll />
      </body>
    </html>
  );
}
