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
  researchRole: "MCA AIML Student · AI Researcher & Patent Inventor",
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
    title: "Mohit Dutta | AI/ML Engineer, MCA AIML Student & AI Researcher",
    description:
      "Portfolio of Mohit Dutta — AI/ML Engineer, MCA AIML Student, AI Researcher and Indian Patent Inventor (Pub. 52/2025) specializing in Generative AI, Agentic AI, Computer Vision (YOLOv8), Edge IoT and Enterprise AI Automation.",
  },
  profiles: {
    linkedin: "https://www.linkedin.com/in/mohitduttaai",
    github: "https://github.com/mohit9998A",
    leetcode: "https://leetcode.com/u/mohitcod",
    automationRepo: "https://github.com/mohit9998A/N8n-Social-Media-Marketing-Automation",
    anprRepo: "https://github.com/mohit9998A/ANPR-system",
    tollDemoVideo: "https://www.linkedin.com/posts/mohitduttaai_ai-machinelearning-deeplearning-ugcPost-7362124866050797570-Zj4d/",
  },
} as const;

export const mailto = `mailto:${site.email}`;

export type NavItem = { id: string; label: string; hint: string };

/** Primary navigation. `id` must match a section's `data-nav` group. */
export const navItems: NavItem[] = [
  { id: "highlights", label: "Featured", hint: "LinkedIn posts, photos & demo videos" },
  { id: "experience", label: "Experience", hint: "Timeline, NOC internship & PPO" },
  { id: "work", label: "Work", hint: "Seven case studies & live sites" },
  { id: "capabilities", label: "Capabilities", hint: "Six areas and the stack" },
  { id: "about", label: "About", hint: "Research, patent & background" },
  { id: "contact", label: "Contact", hint: "Email, phone, profiles" },
];

export const socialLinks = [
  { label: "LinkedIn", href: site.profiles.linkedin },
  { label: "GitHub", href: site.profiles.github },
  { label: "LeetCode", href: site.profiles.leetcode },
] as const;
