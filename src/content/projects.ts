/**
 * Case-study content. Copy is limited to substantiated facts; anything shown in
 * product mock-ups is labelled as illustrative inside the visual components.
 */

export type ProjectLink = {
  kind: "demo" | "live" | "code";
  label: string;
  href: string;
};

export type MetaRow = { label: string; value: string };

export type CaseStudy = {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  category: string[];
  intro: string;
  problem: string;
  engineeredTitle?: string;
  engineered: string[];
  useCase: string;
  stack?: string[];
  meta: MetaRow[];
  links: ProjectLink[];
  note?: string;
};

export const bonnAi: CaseStudy = {
  id: "bonn-ai",
  number: "01",
  title: "Bonn AI",
  subtitle: "Enterprise Multi-Agent Assistant",
  category: ["Enterprise AI", "Agentic AI", "LLM Systems"],
  intro:
    "A self-hosted, open-weight LLM-powered multi-agent assistant designed to make enterprise intelligence and internal workflows accessible through one unified AI interface.",
  problem:
    "Company data and everyday work lived in separate systems — Power BI dashboards, Microsoft 365, SAP S/4HANA, Darwinbox and Office files — each with its own interface and its own way of asking a question.",
  engineered: [
    "Built a self-hosted, open-weight LLM assistant supporting 400+ employees.",
    "Implemented multi-agent workflows and real-time Voice AI.",
    "Integrated WhatsApp access.",
    "Connected 4 Power BI dashboards through Microsoft Graph API and GraphQL.",
    "Enabled DAX-based data retrieval and Python-powered visualizations.",
    "Built cross-dashboard root-cause analysis workflows.",
    "Connected Microsoft 365 workspace services: Outlook, Calendar, Teams and Contacts.",
    "Automated scheduling, reminders, mailbox organization and meeting follow-ups using n8n.",
    "Developed custom MCP connectors for SAP S/4HANA, Darwinbox, Excel, PowerPoint and Word.",
  ],
  useCase:
    "Employees use one assistant — including by voice and on WhatsApp — to get answers from dashboards, generate charts, schedule meetings and follow-ups, and work with SAP S/4HANA, Darwinbox and Office documents.",
  stack: [
    "Python",
    "Open-Weight LLMs",
    "Ollama",
    "RAG",
    "Agentic AI",
    "Multi-Agent Systems",
    "LangChain",
    "LangGraph",
    "MCP",
    "n8n",
    "Power BI",
    "GraphQL",
    "Microsoft Graph API",
  ],
  meta: [
    { label: "Organisation", value: "Bonn Nutrients" },
    { label: "Year", value: "2026" },
    { label: "Users", value: "400+ employees" },
    { label: "Deployment", value: "Self-hosted, open-weight" },
  ],
  links: [
    {
      kind: "demo",
      label: "Watch System Demo",
      href: "https://drive.google.com/file/d/12FJbg4q_SIzSrJvqCx8GObUMiM2-kjcy/view",
    },
    { kind: "live", label: "Visit bonn.in", href: "https://www.bonn.in/" },
  ],
  note: "Internal enterprise system, shown here at architecture level. No internal data, credentials or proprietary implementation details are published.",
};

export const commerceIntelligence: CaseStudy = {
  id: "bonn-commerce-intelligence",
  number: "02",
  title: "Bonn Commerce Intelligence",
  subtitle: "Q-Commerce Revenue OS",
  category: ["B2B SaaS", "Competitive Intelligence", "Data Analytics"],
  intro:
    "A B2B competitive intelligence platform delivering market visibility across India's quick-commerce ecosystem.",
  problem:
    "On quick-commerce apps, price, stock and promotions vary by pincode and by dark store. Brands need to see where they and their competitors stand at that level — not as a national average.",
  engineeredTitle: "Platform capabilities",
  engineered: [
    "Competitor product monitoring",
    "Price intelligence",
    "Inventory availability",
    "Promotions monitoring",
    "Product authenticity",
    "Pincode-level market intelligence",
    "Dark-store monitoring",
    "Marketplace performance",
    "AI-powered suggestive shopping assistant",
    "Web crawler and automated data collection",
    "Automated report generation",
  ],
  useCase:
    "Brand and category teams compare prices across platforms, track availability and promotions by pincode, check their rank on each marketplace and generate reports for review.",
  stack: ["Python", "FastAPI", "Web Crawling", "SQL", "AI Agents", "Azure Virtual Machines", "Ubuntu"],
  meta: [
    { label: "Type", value: "B2B SaaS platform" },
    { label: "Monitors", value: "Blinkit, Zepto, Swiggy Instamart" },
    { label: "Hosting", value: "Azure VM on Ubuntu" },
  ],
  links: [
    {
      kind: "demo",
      label: "Watch Platform Demo",
      href: "https://drive.google.com/file/d/1Vvj2KYjNOagsTvfWgMTuSVU71MS0dB3W/view?usp=sharing",
    },
  ],
};

export const ecommerceAutomation: CaseStudy = {
  id: "ecommerce-automation",
  number: "03",
  title: "AI-Powered E-commerce Sales & Marketing Automation",
  category: ["Agentic AI", "E-commerce", "Marketing Automation"],
  intro:
    "Intelligent shopping and customer engagement systems that connect AI chatbots with automated ecommerce operations.",
  problem:
    "Shoppers drop off when questions go unanswered or a checkout is left half-finished, and one-size-fits-all campaigns ignore what each customer actually browsed and bought.",
  engineered: [],
  useCase:
    "Store teams answer customer messages automatically, route complaints and feedback, run campaigns, and recover abandoned checkouts with timed, personalised follow-ups.",
  stack: ["n8n", "Shopify", "Python", "LangChain", "Generative AI", "WhatsApp Automation", "Google Analytics"],
  meta: [
    { label: "Clients", value: "House of Veda, La Romaire" },
    { label: "Channels", value: "WhatsApp, Shopify, email" },
    { label: "Approach", value: "Intent classification, segmentation" },
  ],
  links: [
    {
      kind: "demo",
      label: "Watch Automation Demo",
      href: "https://drive.google.com/file/d/1TZL72gkWjaMm7wcjhgpGaeeu1AEKmT6x/view?usp=sharing",
    },
    { kind: "live", label: "houseofveda.com", href: "https://www.houseofveda.com/" },
    { kind: "live", label: "laromaire.com", href: "https://www.laromaire.com/" },
  ],
};

export const ecommerceClients = [
  {
    name: "House of Veda",
    href: "https://www.houseofveda.com/",
    focus: "Conversational commerce",
    points: [
      "Built an AI-powered Agentic Shopping sales chatbot.",
      "Developed a WhatsApp chatbot with intent classification.",
      "Handled customer queries, feedback, complaints, shopping and marketing campaigns.",
      "Built customer engagement workflows.",
    ],
  },
  {
    name: "La Romaire",
    href: "https://www.laromaire.com/",
    focus: "Checkout recovery",
    points: [
      "Developed a 3D Shopify e-commerce website.",
      "Automated abandoned-cart and checkout recovery.",
      "Implemented customer segmentation based on purchase history and SKU interactions.",
      "Integrated Google Analytics session monitoring.",
      "Automated personalised follow-ups at 30 minutes, 1 hour and 3 hours.",
    ],
  },
] as const;

export const leadAutomation: CaseStudy = {
  id: "bonn-lead-automation",
  number: "04",
  title: "Bonn Admin Lead Capture & Internal Mailing Automation",
  category: ["Business Process Automation", "Backend Engineering"],
  intro:
    "Automated Bonn.in lead operations by developing backend and admin workflows for form capture, lead filtering, asynchronous client confirmation emails, WhatsApp triggers and departmental routing.",
  problem:
    "Website enquiries were distributed to departments by hand, and follow-up depended on someone forwarding each lead.",
  engineeredTitle: "Features",
  engineered: [
    "Automated lead capture.",
    "Department-based email routing.",
    "Asynchronous customer confirmation.",
    "WhatsApp confirmation triggers.",
    "Automatic Excel sheet generation.",
    "Templated internal lead reports.",
    "Scheduled report delivery at 10 AM and 2 PM.",
  ],
  useCase:
    "Every enquiry from bonn.in is acknowledged automatically, routed to the right department and summarised in Excel reports that arrive twice a day.",
  meta: [
    { label: "Organisation", value: "Bonn Nutrients" },
    { label: "Year", value: "2026" },
    { label: "Reports", value: "Daily at 10:00 and 14:00" },
  ],
  links: [
    {
      kind: "demo",
      label: "Watch Workflow Demo",
      href: "https://drive.google.com/file/d/15XdlBlER6jj-dLHfBn75aLZPi2QnztvL/view?usp=drive_link",
    },
    { kind: "live", label: "Visit bonn.in", href: "https://www.bonn.in/" },
  ],
};

export const reconciliation: CaseStudy = {
  id: "reconciliation-agent",
  number: "05",
  title: "AI-Powered Order & Payment Reconciliation Agent",
  category: ["AI Automation", "Fintech Workflows"],
  intro:
    "Built an AI-powered reconciliation dashboard to monitor ecommerce orders, dispatch timelines, delivery costs, payment transactions and settlement amounts.",
  problem:
    "Checking every order against courier charges, Razorpay settlements and bank credits by hand is slow, and small mismatches slip through.",
  engineeredTitle: "Capabilities",
  engineered: [
    "Order monitoring.",
    "Delivery partner reconciliation.",
    "Razorpay settlement comparison.",
    "Bank reconciliation.",
    "Transaction-level mismatch detection.",
    "Disputed amount identification.",
  ],
  useCase:
    "Finance reviews the transactions the agent flags — mismatched charges, missing settlements and disputed amounts — instead of matching every order line by hand.",
  meta: [
    { label: "Organisation", value: "Bonn Nutrients" },
    { label: "Year", value: "2026" },
    { label: "Sources", value: "Orders, couriers, Razorpay, bank" },
  ],
  links: [],
  note: "Internal finance tool — no public demo. Figures in the ledger are illustrative.",
};

export const caseStudies = [
  bonnAi,
  commerceIntelligence,
  ecommerceAutomation,
  leadAutomation,
  reconciliation,
];

export const additionalWork = [
  {
    name: "Fabxpert Metal",
    context: "UAE metal manufacturing business",
    points: [
      "Next.js website development",
      "Lead capture funnel",
      "Automated email templates",
      "Personalised AI-assisted outreach",
    ],
    link: { label: "fabxpertmetal.ae", href: "https://www.fabxpertmetal.ae/" },
  },
  {
    name: "Shudhi Herbals",
    context: "Shopify storefront",
    points: [
      "Shopify e-commerce website",
      "3D product presentation",
      "LangChain-based RAG sales chatbot",
    ],
    link: { label: "shudhiherbals.com", href: "https://www.shudhiherbals.com/" },
  },
  {
    name: "Social Media Automation Pipeline",
    context: "Public repository",
    points: [
      "n8n-based automation",
      "AI content generation",
      "RunPod / ComfyUI image and video generation pipeline",
    ],
    link: {
      label: "View on GitHub",
      href: "https://github.com/mohit9998A/N8n-Social-Media-Marketing-Automation",
    },
  },
] as const;
