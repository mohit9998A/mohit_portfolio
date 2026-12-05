import { Suspense } from "react";

import portrait from "@/assets/mohit-dutta-portrait.jpg";
import { Hero } from "@/components/hero/hero";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { FeaturedHighlights } from "@/components/sections/featured-highlights";
import { Research } from "@/components/sections/research";
import { TechStack } from "@/components/sections/tech-stack";
import { SelectedWork } from "@/components/work/selected-work";
import { site, siteUrl } from "@/content/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  image: `${siteUrl}${portrait.src}`,
  jobTitle: `${site.role}, ${site.researchRole}`,
  description: site.seo.description,
  email: `mailto:${site.email}`,
  telephone: "+91-8968935766",
  address: { "@type": "PostalAddress", addressLocality: "Chandigarh", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "Bonn Nutrients Pvt Ltd", url: "https://www.bonn.in/" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Chandigarh University" },
    { "@type": "CollegeOrUniversity", name: "PCTE Group of Institutes" },
  ],
  award: "Indian Patent Published 52/2025 (Application No. 202511110608) — Contactless Toll Collection System Using ESP32 Authentication and ANPR Verification",
  knowsAbout: [
    "Generative AI",
    "Agentic AI",
    "Large Language Models",
    "Multi-Agent Systems",
    "Voice AI",
    "Retrieval Augmented Generation",
    "Model Context Protocol",
    "Computer Vision",
    "YOLOv8",
    "Optical Character Recognition",
    "Edge AI",
    "IoT Systems",
    "LangChain",
    "LangGraph",
    "n8n",
    "MLOps",
    "LLMOps",
  ],
  sameAs: [site.profiles.linkedin, site.profiles.github, site.profiles.leetcode],
};

export default function Home() {
  return (
    <>
      {/* Suspense boundaries let React hydrate each section as a separate, interruptible task */}
      <Suspense>
        <SiteHeader />
      </Suspense>
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense>
          <Hero />
        </Suspense>
        <Suspense>
          <FeaturedHighlights />
        </Suspense>
        <Suspense>
          <Experience />
        </Suspense>
        <Suspense>
          <SelectedWork />
        </Suspense>
        <Suspense>
          <Capabilities />
        </Suspense>
        <Suspense>
          <TechStack />
        </Suspense>
        <Suspense>
          <Research />
        </Suspense>
        <Suspense>
          <About />
        </Suspense>
        <Suspense>
          <Contact />
        </Suspense>
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
