/**
 * Site-wide identity, links and configuration.
 * Everything a recruiter can click lives here so links are edited in one place.
 */

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Absolute origin used for canonical URLs, Open Graph, sitemap and JSON-LD. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (productionHost ? `https://${productionHost}` : "http://localhost:3000")
).replace(/\/$/, "");

export const site = {
  name: "Mohit Dutta",
  initials: "MD",
  monogramSuffix: "Systems Engineering",
  role: "AI/ML Engineer",
  location: "Chandigarh, India",
  currentOrg: "Bonn Nutrients",
  email: "mohitduttaaiml@gmail.com",
  phone: { display: "+91 8968935766", href: "tel:+918968935766" },
  /** Resume location (Google Drive). NEXT_PUBLIC_RESUME_URL can override it without touching code. */
  resumeUrl:
    process.env.NEXT_PUBLIC_RESUME_URL?.trim() ||
    "https://drive.google.com/file/d/1tA_lbewI2eqIm83_eZSgcz0kI6bJleyF/view?usp=sharing",
  resumeFileName: "Mohit-Dutta-AI-ML-Engineer-Resume.pdf",
  seo: {
    title: "Mohit Dutta | AI Engineer | Generative AI & Agentic AI",
    description:
      "Portfolio of Mohit Dutta, AI/ML Engineer specializing in Generative AI, Agentic AI, LLMs, Multi-Agent Systems, RAG, MCP and Enterprise AI Automation.",
  },
  profiles: {
    linkedin: "https://www.linkedin.com/in/mohitduttaai",
    github: "https://github.com/mohit9998A",
    leetcode: "https://leetcode.com/u/mohitcod",
    automationRepo: "https://github.com/mohit9998A/N8n-Social-Media-Marketing-Automation",
  },
} as const;

export const mailto = `mailto:${site.email}`;

export type NavItem = { id: string; label: string; hint: string };

/** Primary navigation. `id` must match a section's `data-nav` group. */
export const navItems: NavItem[] = [
  { id: "work", label: "Work", hint: "Five case studies" },
  { id: "capabilities", label: "Capabilities", hint: "Four areas and the stack" },
  { id: "experience", label: "Experience", hint: "Roles, research, education" },
  { id: "about", label: "About", hint: "Background" },
  { id: "contact", label: "Contact", hint: "Email, phone, profiles" },
];

export const socialLinks = [
  { label: "LinkedIn", href: site.profiles.linkedin },
  { label: "GitHub", href: site.profiles.github },
  { label: "LeetCode", href: site.profiles.leetcode },
] as const;
