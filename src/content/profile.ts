/**
 * Capabilities, experience, technology stack, achievements and education.
 */

export type Capability = {
  number: string;
  title: string;
  summary: string;
  items: string[];
  diagram: "agentic" | "vision" | "integration" | "automation" | "backend" | "infrastructure";
};

export const capabilities: Capability[] = [
  {
    number: "01",
    title: "Generative & Agentic AI",
    summary: "Models that plan, call tools and ground their answers in your data.",
    diagram: "agentic",
    items: [
      "Large Language Models",
      "Open-weight LLMs",
      "Multi-Agent Systems",
      "Agent orchestration",
      "LangChain and LangGraph",
      "Tool calling",
      "Model Context Protocol",
      "Prompt Engineering",
      "RAG pipelines",
      "Embeddings and vector search",
    ],
  },
  {
    number: "02",
    title: "Computer Vision & Edge AI",
    summary: "Real-time object detection, OCR and sensor fusion deployed on embedded edge hardware.",
    diagram: "vision",
    items: [
      "YOLOv8 object detection",
      "EasyOCR pipelines",
      "Multi-frame IoU tracking",
      "Perceptual image hashing",
      "OpenCV video pipelines",
      "ESP32 BLE telemetry",
      "RSSI 50 m radar filtering",
      "Raspberry Pi edge nodes",
      "Streamlit inference apps",
      "ANPR verification",
    ],
  },
  {
    number: "03",
    title: "Enterprise AI Integration",
    summary: "Connecting assistants and voice agents to the systems a business already runs on.",
    diagram: "integration",
    items: [
      "Microsoft Graph API",
      "GraphQL",
      "Power BI integrations",
      "MCP connectors",
      "SAP S/4HANA integration",
      "Darwinbox integration",
      "Microsoft 365 automation",
      "REST API Design",
      "Backend programming",
      "CRM sync & voice intelligence",
    ],
  },
  {
    number: "04",
    title: "Automation Engineering",
    summary: "Event-driven and voice workflows that remove manual hand-offs.",
    diagram: "automation",
    items: [
      "n8n workflows",
      "Multi-agent Voice AI",
      "Outbound sales & feedback AI",
      "WhatsApp Automation",
      "Shopify integration",
      "CRM automation",
      "Lead capture and routing",
      "Email orchestration",
      "Customer segmentation",
      "Automated reporting",
    ],
  },
  {
    number: "05",
    title: "Full-Stack & Geospatial Systems",
    summary: "Production APIs, geospatial rules and operator dashboards backed by clean schemas.",
    diagram: "backend",
    items: [
      "Node.js and Express 5",
      "MongoDB and Mongoose",
      "GeoJSON 2dsphere queries",
      "Haversine distance logic",
      "React 19 and Next.js",
      "TanStack React Query",
      "Tailwind CSS",
      "OpenAPI and ReDoc",
    ],
  },
  {
    number: "06",
    title: "AI Infrastructure & Deployment",
    summary: "Training and serving models privately, from GPU instances to edge devices.",
    diagram: "infrastructure",
    items: [
      "Self-hosted LLM serving",
      "Ollama",
      "Hugging Face",
      "GGUF models",
      "Docker",
      "Azure VM hosting",
      "Ubuntu",
      "Tesla T4 GPU training",
      "MLOps / LLMOps",
      "Python and FastAPI",
    ],
  },
];

export type RoleLink = {
  label: string;
  href: string;
};

export type Role = {
  org: string;
  role: string;
  period: string;
  dateTime: string;
  location: string;
  points: string[];
  links?: RoleLink[];
};

export const experience: Role[] = [
  {
    org: "Bonn Nutrients Pvt Ltd",
    role: "AI/ML Engineer · Full-Time (PPO)",
    period: "June 2026 – Present",
    dateTime: "2026-06",
    location: "Chandigarh, India · Full-Time PPO",
    points: [
      "Converted to full-time AI/ML Engineer via Pre-Placement Offer (PPO) in June 2026 following MCA completion and internship performance.",
      "Scaled Bonn AI across 400+ employees with self-hosted open-weight LLM multi-agent workflows, WhatsApp access and the 24/7 Bonn Group Multi-Agent Voice AI Router (300+ inbound calls/day, 7 concurrent sessions, +30% customer retention from outbound calls).",
      "Integrated 4 Power BI dashboards via Microsoft Graph API and GraphQL with DAX analytics and cross-dashboard root-cause analysis.",
      "Developed custom MCP connectors for SAP S/4HANA, Darwinbox, Excel, PowerPoint and Word alongside automated Microsoft 365 workflows in n8n.",
      "Developed AI-powered order and payment reconciliation systems across couriers, Razorpay settlements and bank credits.",
    ],
    links: [{ label: "400+ Employee Bonn AI Post", href: "https://lnkd.in/p/ge_nRje7" }],
  },
  {
    org: "Bonn Nutrients Pvt Ltd",
    role: "AI/ML Engineer Intern · On-Campus Placement (Final-Semester NOC)",
    period: "January 2026 – May 2026",
    dateTime: "2026-01",
    location: "Chandigarh, India · Campus Placement (NOC)",
    points: [
      "Selected via Chandigarh University on-campus placement and joined in January 2026 on final-semester No Objection Certificate (NOC) while completing MCA (AI & ML).",
      "Architected the self-hosted open-weight LLM foundation for Bonn AI and prototyped multi-agent tool orchestration.",
      "Built the Bonn Group Multi-Agent Voice AI Router receptionist managing department-wise inquiries and child brands (HOV, La Americana, Bonn Bread, Bonn Biscuit, Choice, La Gourmet) via brand-specific grounded RAG knowledge bases and CRM sync (300+ inbound calls 24/7, 7 concurrent sessions).",
      "Automated CRM outreach workflows with outbound feedback and sales Voice AI calls, increasing customer retention by 30%.",
      "Engineered the www.bonn.in web platform backend lead capture, asynchronous email confirmations, WhatsApp triggers, departmental routing and 10 AM / 2 PM Excel reports.",
      "Converted internship into a full-time Pre-Placement Offer (PPO) starting June 2026.",
    ],
    links: [{ label: "Joined Bonn (LinkedIn)", href: "https://lnkd.in/p/gYxhpGiy" }],
  },
  {
    org: "Phoenix Works",
    role: "Freelance AI Automation & Full-Stack Developer (Alongside Full-Time MCA)",
    period: "September 2025 – December 2025",
    dateTime: "2025-09",
    location: "India · Freelance (Concurrent with Full-Time MCA)",
    points: [
      "Executed freelance client projects independently alongside full-time MCA (AI & ML) coursework at Chandigarh University.",
      "Built 3D e-commerce and full-stack client websites including House of Veda (www.houseofveda.com), La Romaire (www.laromaire.com), Shudhi Herbals and Fabxpert Metal.",
      "Developed an abandoned-cart recovery system using n8n and Shopify for La Romaire.",
      "Implemented customer segmentation using purchase history and SKU interactions.",
      "Built a LangChain RAG & Agentic AI sales chatbot for House of Veda and Shudhi Herbals.",
      "Developed a Next.js lead capture funnel and automated email workflow for Fabxpert Metal.",
    ],
  },
  {
    org: "Chandigarh University — MCA (AI & ML) & Patent Lab",
    role: "Full-Time MCA (AI & ML) Student · AI Researcher & Patent Co-Inventor",
    period: "2024 – 2026 · Full-Time MCA",
    dateTime: "2024-08",
    location: "Mohali, Punjab, India",
    points: [
      "Full-time Master of Computer Applications in Artificial Intelligence & Machine Learning (CGPA 8.9); transitioned into Bonn Nutrients in Jan 2026 via campus placement on final-semester NOC.",
      "Co-invented and published Indian Patent 52/2025 (App. 202511110608) for contactless toll collection combining ESP32 BLE authentication and ANPR verification.",
      "Engineered a 50 m BLE RSSI radar filter on a Raspberry Pi edge brain with dual ESP32 receivers, field-tested across 50 vehicles at up to 80 km/h.",
      "Trained a custom YOLOv8s plate detector (95.19% peak mAP@50) paired with EasyOCR, multi-frame IoU/perceptual-hash deduplication, and an Express 5 / MongoDB / React 19 platform.",
      "Led the Chandigarh University team at Smart India Hackathon (SIH).",
    ],
    links: [
      { label: "Smart Toll Demo (LinkedIn)", href: "https://www.linkedin.com/posts/mohitduttaai_ai-machinelearning-deeplearning-ugcPost-7362124866050797570-Zj4d/" },
      { label: "SIH Team Lead Highlight", href: "https://lnkd.in/p/gCCFJg28" },
    ],
  },
  {
    org: "PCTE Group of Institutes",
    role: "Bachelor of Computer Applications (BCA)",
    period: "2021 – 2024 · Full-Time Undergraduate",
    dateTime: "2021-08",
    location: "Punjab, India",
    points: [
      "Completed Bachelor of Computer Applications (75.1%), building core foundations in data structures, algorithms, databases, software engineering and web development.",
      "Progressed directly into full-time MCA (AI & Machine Learning) at Chandigarh University in 2024.",
    ],
  },
];

export type LinkedInHighlight = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  metric: string;
  href: string;
  embedUrl: string;
  ctaLabel: string;
};

export const linkedinHighlights: LinkedInHighlight[] = [
  {
    id: "bonn-ai-400",
    tag: "Enterprise AI · Production Launch",
    title: "400+ Employee Enterprise Bonn AI",
    summary:
      "Shipping a self-hosted, open-weight LLM multi-agent assistant for 400+ employees — integrating Power BI DAX analytics, Voice AI, WhatsApp, Microsoft 365, SAP S/4HANA and Darwinbox.",
    metric: "400+ Users · Multi-Agent + Voice AI",
    href: "https://lnkd.in/p/ge_nRje7",
    embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7467110552608378881",
    ctaLabel: "Open post on LinkedIn",
  },
  {
    id: "joined-bonn",
    tag: "Campus Placement · NOC → PPO",
    title: "Joined Bonn Nutrients — Intern (NOC) to Full-Time PPO",
    summary:
      "Selected via Chandigarh University campus placement in January 2026 on final-semester NOC while finishing MCA (AI & ML), then converted to full-time AI/ML Engineer via PPO in June 2026.",
    metric: "Jan 2026 NOC Intern → Jun 2026 PPO",
    href: "https://lnkd.in/p/gYxhpGiy",
    embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7414510590204764160",
    ctaLabel: "Open post on LinkedIn",
  },
  {
    id: "sih-team-lead",
    tag: "National Hackathon · Leadership",
    title: "Hackathon Team Lead — Smart India Hackathon (SIH)",
    summary:
      "Led team engineering and applied AI architecture while representing Chandigarh University at Smart India Hackathon — shipping rapid end-to-end prototypes under competition constraints.",
    metric: "Team Lead · Chandigarh University",
    href: "https://lnkd.in/p/gCCFJg28",
    embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7375969930355191808",
    ctaLabel: "Open post on LinkedIn",
  },
  {
    id: "smart-toll-demo",
    tag: "Indian Patent 52/2025 · Live Demo",
    title: "Contactless Smart Toll & YOLOv8s ANPR Prototype",
    summary:
      "Field-tested ESP32 BLE 50 m RSSI radar on Raspberry Pi paired with YOLOv8s (95.19% peak mAP@50) + EasyOCR across 50 vehicles at up to 80 km/h.",
    metric: "50 Cars @ 80 km/h · App. 202511110608",
    href: "https://www.linkedin.com/posts/mohitduttaai_ai-machinelearning-deeplearning-ugcPost-7362124866050797570-Zj4d/",
    embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7362124866050797570",
    ctaLabel: "Watch demo on LinkedIn",
  },
];

/** `refs` point to case-study numbers where the technology is documented on this page. */
export type StackItem = { name: string; refs?: string[] };
export type StackGroup = { group: string; items: StackItem[] };

export const stack: StackGroup[] = [
  {
    group: "AI, LLM & Vision",
    items: [
      { name: "Generative AI", refs: ["01", "03"] },
      { name: "Agentic AI", refs: ["01", "02", "03", "07"] },
      { name: "Multi-Agent Systems", refs: ["01", "07"] },
      { name: "Voice AI Routing", refs: ["01", "07"] },
      { name: "LLMs", refs: ["01", "07"] },
      { name: "RAG", refs: ["01", "07"] },
      { name: "YOLOv8s", refs: ["06"] },
      { name: "EasyOCR", refs: ["06"] },
      { name: "Computer Vision", refs: ["06"] },
      { name: "Ollama", refs: ["01"] },
      { name: "Hugging Face" },
      { name: "Prompt Engineering" },
      { name: "MCP", refs: ["01"] },
    ],
  },
  {
    group: "Frameworks & APIs",
    items: [
      { name: "Python", refs: ["01", "02", "03", "06", "07"] },
      { name: "LangChain", refs: ["01", "03"] },
      { name: "LangGraph", refs: ["01"] },
      { name: "FastAPI", refs: ["02"] },
      { name: "Node.js", refs: ["06"] },
      { name: "Express 5", refs: ["06"] },
      { name: "React 19", refs: ["06"] },
      { name: "Next.js" },
      { name: "OpenCV", refs: ["06"] },
      { name: "Streamlit", refs: ["06"] },
    ],
  },
  {
    group: "Automation",
    items: [
      { name: "n8n", refs: ["01", "03", "07"] },
      { name: "CRM Voice Intelligence", refs: ["07"] },
      { name: "Outbound Sales AI", refs: ["07"] },
      { name: "Shopify", refs: ["03"] },
      { name: "WhatsApp Automation", refs: ["01", "03", "04"] },
      { name: "Microsoft Graph API", refs: ["01"] },
      { name: "GraphQL", refs: ["01"] },
    ],
  },
  {
    group: "Data & Intelligence",
    items: [
      { name: "SQL", refs: ["02"] },
      { name: "MongoDB", refs: ["06"] },
      { name: "GeoJSON / Haversine", refs: ["06"] },
      { name: "OpenAPI / ReDoc", refs: ["06"] },
      { name: "Power BI", refs: ["01"] },
      { name: "DAX", refs: ["01"] },
      { name: "Embeddings", refs: ["01", "07"] },
      { name: "Vector Databases", refs: ["01", "07"] },
      { name: "Web Crawling", refs: ["02"] },
      { name: "Google Analytics", refs: ["03"] },
    ],
  },
  {
    group: "Infrastructure & Edge",
    items: [
      { name: "Docker" },
      { name: "Ubuntu", refs: ["02"] },
      { name: "Azure VM", refs: ["02"] },
      { name: "ESP32 BLE", refs: ["06"] },
      { name: "Raspberry Pi", refs: ["06"] },
      { name: "Tesla T4 GPU", refs: ["06"] },
      { name: "GPU Inference" },
      { name: "MLOps" },
      { name: "LLMOps" },
    ],
  },
];

export const patent = {
  title: "Contactless Toll Collection System Using ESP32 Authentication and ANPR Verification",
  shortTitle: "Next Generation Smart Toll Tax System — IoT & AI",
  status: "Indian Patent Published",
  office: "Indian Patent Office (inPASS)",
  applicationNumber: "202511110608",
  filingDate: "12/11/2025",
  publicationNumber: "52/2025",
  publicationType: "INA",
  publicationDate: "26/12/2025",
  field: "Electronics",
  ipc: "G08G 1/017 · H04N 21/8352 · B60R 25/24 · B62D 41/00 · E06B 1/36",
  inventors: "Mohit Dutta, Sachin Chawla",
  applicant: "Chandigarh University",
  caseStudyId: "smart-toll-anpr",
  searchUrl: "https://iprsearch.ipindia.gov.in/PublicSearch/",
};

export type Recognition = {
  result: string;
  event: string;
  detail?: string;
  icon: "trophy" | "medal" | "flag";
  href?: string;
  linkLabel?: string;
};

export const recognitions: Recognition[] = [
  { result: "Winner", event: "Campus Hackathon", detail: "Team Lead, competing among 100+ teams", icon: "trophy" },
  { result: "Top 60", event: "Zero to One National Hackathon 2025", detail: "Among 1,300+ teams", icon: "medal" },
  { result: "2nd Prize", event: "Code Clash 2025", icon: "medal" },
  { result: "3rd Prize", event: "iTech Fiesta 2025", icon: "medal" },
  {
    result: "Team Lead",
    event: "Smart India Hackathon (SIH)",
    detail: "Led Chandigarh University team",
    icon: "flag",
    href: "https://lnkd.in/p/gCCFJg28",
    linkLabel: "View SIH highlight post",
  },
];

export const education = [
  {
    school: "Chandigarh University",
    degree: "MCA — Artificial Intelligence & Machine Learning",
    score: "CGPA 8.9",
    period: "2024–2026",
  },
  {
    school: "PCTE Group of Institutes",
    degree: "BCA",
    score: "75.1%",
    period: "2021–2024",
  },
];

export const certifications: { name: string; issuer?: string }[] = [
  { name: "Machine Learning", issuer: "IBM" },
  { name: "Prompt Engineering" },
  { name: "Geodata Processing using Python", issuer: "ISRO" },
];

export const heroMetrics = [
  { value: "400+", label: "Enterprise AI users (Bonn AI)" },
  { value: "300+", label: "24/7 Voice calls · +30% retention" },
  { value: "52/2025", label: "Indian Patent published (AI & IoT)" },
  { value: "95.19%", label: "YOLOv8s ANPR peak mAP@50" },
];
