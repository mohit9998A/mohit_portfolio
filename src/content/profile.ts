/**
 * Capabilities, experience, technology stack, achievements and education.
 */

export type Capability = {
  number: string;
  title: string;
  summary: string;
  items: string[];
  diagram: "agentic" | "integration" | "automation" | "infrastructure";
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
    title: "Enterprise AI Integration",
    summary: "Connecting assistants to the systems a business already runs on.",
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
    ],
  },
  {
    number: "03",
    title: "Automation Engineering",
    summary: "Event-driven workflows that remove manual hand-offs.",
    diagram: "automation",
    items: [
      "n8n workflows",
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
    number: "04",
    title: "AI Infrastructure & Deployment",
    summary: "Serving models privately, on hardware the business controls.",
    diagram: "infrastructure",
    items: [
      "Self-hosted LLM serving",
      "Ollama",
      "Hugging Face",
      "GGUF models",
      "Docker",
      "Azure VM hosting",
      "Ubuntu",
      "GPU inference",
      "MLOps / LLMOps",
      "Python and FastAPI",
    ],
  },
];

export type Role = {
  org: string;
  role: string;
  period: string;
  dateTime: string;
  location: string;
  points: string[];
};

export const experience: Role[] = [
  {
    org: "Bonn Nutrients Pvt Ltd",
    role: "AI/ML Engineer",
    period: "January 2026 – Present",
    dateTime: "2026-01",
    location: "Chandigarh, India",
    points: [
      "Built Bonn AI, a self-hosted open-weight LLM multi-agent assistant for 400+ employees.",
      "Integrated 4 Power BI dashboards via Microsoft Graph API and GraphQL.",
      "Connected Bonn AI with automated Microsoft 365 workflows using n8n.",
      "Developed MCP connectors for SAP S/4HANA, Darwinbox, Excel, PowerPoint and Word.",
      "Built Bonn.in backend lead automation and departmental email workflows.",
      "Developed AI-powered order and payment reconciliation systems.",
    ],
  },
  {
    org: "Phoenix Works",
    role: "AI Automation & Full-Stack Developer Intern",
    period: "September 2025 – December 2025",
    dateTime: "2025-09",
    location: "India",
    points: [
      "Built 3D e-commerce and full-stack websites for client brands.",
      "Developed an abandoned-cart recovery system using n8n and Shopify.",
      "Implemented customer segmentation using purchase history and SKU interactions.",
      "Built a LangChain RAG sales chatbot.",
      "Developed a Next.js lead capture funnel and automated email workflow for Fabxpert Metal.",
    ],
  },
];

/** `refs` point to case-study numbers where the technology is documented on this page. */
export type StackItem = { name: string; refs?: string[] };
export type StackGroup = { group: string; items: StackItem[] };

export const stack: StackGroup[] = [
  {
    group: "AI & LLM",
    items: [
      { name: "Generative AI", refs: ["01", "03"] },
      { name: "Agentic AI", refs: ["01", "02", "03"] },
      { name: "Multi-Agent Systems", refs: ["01"] },
      { name: "LLMs", refs: ["01"] },
      { name: "RAG", refs: ["01"] },
      { name: "Ollama", refs: ["01"] },
      { name: "Hugging Face" },
      { name: "Prompt Engineering" },
      { name: "MCP", refs: ["01"] },
    ],
  },
  {
    group: "Frameworks",
    items: [
      { name: "Python", refs: ["01", "02", "03"] },
      { name: "LangChain", refs: ["01", "03"] },
      { name: "LangGraph", refs: ["01"] },
      { name: "FastAPI", refs: ["02"] },
      { name: "Next.js" },
    ],
  },
  {
    group: "Automation",
    items: [
      { name: "n8n", refs: ["01", "03"] },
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
      { name: "Power BI", refs: ["01"] },
      { name: "DAX", refs: ["01"] },
      { name: "Embeddings" },
      { name: "Vector Databases" },
      { name: "Web Crawling", refs: ["02"] },
      { name: "Google Analytics", refs: ["03"] },
    ],
  },
  {
    group: "Infrastructure",
    items: [
      { name: "Docker" },
      { name: "Ubuntu", refs: ["02"] },
      { name: "Azure VM", refs: ["02"] },
      { name: "GPU Inference" },
      { name: "MLOps" },
      { name: "LLMOps" },
    ],
  },
];

export const patent = {
  title: "Next Generation Smart Toll Tax System — IoT & AI",
  status: "Patent application filed",
  office: "Indian Patent Office",
  applicationNumber: "2025111110608",
  searchUrl: "https://iprsearch.ipindia.gov.in/PublicSearch/",
};

export type Recognition = { result: string; event: string; detail?: string; icon: "trophy" | "medal" | "flag" };

export const recognitions: Recognition[] = [
  { result: "Winner", event: "Campus Hackathon", detail: "Team Lead, competing among 100+ teams", icon: "trophy" },
  { result: "Top 60", event: "Zero to One National Hackathon 2025", detail: "Among 1,300+ teams", icon: "medal" },
  { result: "2nd Prize", event: "Code Clash 2025", icon: "medal" },
  { result: "3rd Prize", event: "iTech Fiesta 2025", icon: "medal" },
  { result: "Participant", event: "Smart India Hackathon", detail: "Represented Chandigarh University", icon: "flag" },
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
  { value: "400+", label: "Employees supported" },
  { value: "4", label: "Power BI dashboards integrated" },
  { value: "10+", label: "Concurrent voice calls" },
  { value: "3", label: "Language voice support" },
];
