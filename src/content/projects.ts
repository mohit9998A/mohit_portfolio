/**
 * Case-study content. Copy is limited to substantiated facts; anything shown in
 * product mock-ups is labelled as illustrative inside the visual components.
 */

export type ProjectLink = {
  kind: "demo" | "live" | "code" | "patent";
  label: string;
  href: string;
};

export type MetaRow = { label: string; value: string };

export type CaseStudy = {
  id: string;
  number: string;
  badge?: string;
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
    {
      kind: "live",
      label: "400+ User Launch Post",
      href: "https://lnkd.in/p/ge_nRje7",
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

export const smartTollSystem: CaseStudy = {
  id: "smart-toll-anpr",
  number: "06",
  badge: "Published Indian Patent 52/2025",
  title: "Contactless Smart Toll & High-Speed ANPR System",
  subtitle: "Patented ESP32 BLE 50 m Radar & YOLOv8s Vision",
  category: ["Patented AI & IoT", "Computer Vision", "Edge-to-Cloud Systems"],
  intro:
    "A patented, queue-less highway tolling and traffic enforcement platform fusing ESP32 Bluetooth Low Energy 50 m RSSI radar filtering on a Raspberry Pi edge brain with a custom YOLOv8s + EasyOCR ANPR pipeline and a 5-step Node.js/MongoDB decision engine.",
  problem:
    "Barrier toll plazas and passive RFID (FASTag) lanes suffer from windshield tint interference, line-of-sight dropouts, adjacent-lane misreads and zero visual verification — driving toll queues estimated at ₹1,44,000 Cr/year in wasted fuel and productivity (NITI Aayog, 2023) and ~12 million tons of CO₂/year from idling vehicles.",
  engineered: [
    "Co-invented and published Indian Patent 52/2025 (App. 202511110608, filed 12 Nov 2025, published 26 Dec 2025) covering ESP32 BLE authentication and ANPR verification.",
    "Engineered a 50 m BLE RSSI radar filter on a Raspberry Pi Toll Plaza Brain connected to dual prototype ESP32 receivers and per-vehicle ESP32 BLE beacons.",
    "Field-tested the hardware and AI pipeline across 50 vehicles at up to 80 km/h without lane stops or boom barriers.",
    "Trained a custom YOLOv8s number-plate detector over 140 epochs on a Tesla T4 GPU (95.19% peak mAP@50 at Epoch 95; 94.00% recall and 94.02% mAP@50 at Epoch 140).",
    "Implemented PlateTracker multi-frame deduplication fusing bounding-box IoU (0.5), OCR similarity (0.85), 8×8 perceptual image hashing (>0.8) and frame skipping.",
    "Built a 5-step Express 5 + MongoDB toll engine with GeoJSON 2dsphere 20 km Haversine hometown exemptions and automated E-Challans.",
    "Paired the backend with ReDoc OpenAPI docs, a React 19 + TanStack Query operator dashboard and a Streamlit ANPR CSV/JSON audit interface.",
  ],
  useCase:
    "Vehicles cross multi-lane highway gantries at up to 80 km/h: the 50 m BLE radar and YOLOv8s ANPR pair cross-verify identity, grant automatic ₹0 exemptions within 20 km of hometown coordinates, settle tolls or issue E-Challans, and route disputed charges to operators.",
  stack: [
    "Python",
    "YOLOv8s",
    "EasyOCR",
    "OpenCV",
    "ESP32 BLE",
    "Raspberry Pi",
    "Node.js",
    "Express 5",
    "MongoDB",
    "GeoJSON",
    "React 19",
    "Tailwind CSS",
    "Streamlit",
    "OpenAPI / ReDoc",
  ],
  meta: [
    { label: "Patent record", value: "Pub. 52/2025 · App. 202511110608 (inPASS)" },
    { label: "Applicant", value: "Chandigarh University (2025)" },
    { label: "Field validation", value: "50 vehicles at up to 80 km/h (50 m zone)" },
    { label: "Vision model", value: "YOLOv8s — 95.19% peak mAP@50 · 94.00% recall" },
  ],
  links: [
    {
      kind: "demo",
      label: "Watch Hardware & AI Demo",
      href: "https://www.linkedin.com/posts/mohitduttaai_ai-machinelearning-deeplearning-ugcPost-7362124866050797570-Zj4d/",
    },
    {
      kind: "code",
      label: "View on GitHub",
      href: "https://github.com/mohit9998A/ANPR-system",
    },
    {
      kind: "patent",
      label: "Verify on IP India",
      href: "https://iprsearch.ipindia.gov.in/PublicSearch/",
    },
  ],
  note: "Hardware/edge RSSI radar, YOLOv8s + EasyOCR ANPR pipeline and patent invention led by Mohit Dutta (co-inventor Sachin Chawla; Node.js/MongoDB backend & React admin UI with contributor Kislay Raj). Crossing scenarios in Fig. 7 are illustrative.",
};

export const bonnVoiceRouter: CaseStudy = {
  id: "bonn-voice-router",
  number: "07",
  badge: "24/7 Voice AI · +30% Retention",
  title: "Multi-Agent AI Voice Router & CRM Intelligence",
  subtitle: "Main AI Receptionist, Bonn Group Brand RAG & Outbound Sales",
  category: ["Voice AI", "Multi-Agent Systems", "CRM Automation"],
  intro:
    "A 24/7 multi-agent Voice AI telephony and CRM intelligence system anchored by the Bonn Main Router Receptionist — routing department-wise and multi-brand calls across Bonn Group child companies (HOV, La Americana, Bonn Bread, Bonn Biscuit, Choice, La Gourmet), answering from brand-specific RAG knowledge bases, syncing live with existing CRM workflows, and driving outbound sales and feedback calls.",
  problem:
    "Callers across Bonn Group's corporate lines and consumer brands faced manual IVR queues and slow departmental hand-offs, while customer feedback surveys and retention follow-ups created heavy manual workload across the CRM team.",
  engineered: [
    "Designed the central Bonn Main Router (AI Receptionist) orchestrating bidirectional hand-offs across six specialist agents: Customer Support, Retailer / Distributor, HR / Job Application, Internal Employee Support, Escalation / Human Transfer and Fallback Clarification.",
    "Configured department-wise routing and multi-company coverage across Bonn Group child brands — House of Veda (HOV), La Americana, Bonn Bread, Bonn Biscuit, Choice and La Gourmet — each powered by a dedicated RAG knowledge base for grounded answers.",
    "Scaled production voice telephony to handle 300+ inbound calls 24/7 across 7 concurrent live call sessions simultaneously, with instant warm transfer to human staff when needed.",
    "Integrated bi-directional synchronization with the existing CRM to log caller intents, grounded outcomes, lead qualifications and call dispositions automatically — automating CRM operations with AI voice intelligence.",
    "Deployed automated outbound Voice AI workflows for customer feedback collection and targeted sales outreach, resulting in a 30% increase in customer retention.",
  ],
  useCase:
    "Callers reach one AI Receptionist that identifies brand and department intent across HOV, La Americana, Bonn Bread, Bonn Biscuit, Choice or La Gourmet, resolves inquiries using grounded brand RAG data, updates CRM records in real time, transfers complex cases cleanly to human specialists, and runs proactive outbound feedback and sales retention calls.",
  stack: [
    "Multi-Agent Voice AI",
    "Intent Router",
    "RAG",
    "Grounded Brand KBs",
    "CRM Integration",
    "Outbound Voice AI",
    "Python",
    "n8n",
  ],
  meta: [
    { label: "Organisation", value: "Bonn Group / Bonn Nutrients" },
    { label: "Child companies", value: "HOV, La Americana, Bonn Bread, Bonn Biscuit, Choice, La Gourmet" },
    { label: "Inbound capacity", value: "300+ calls 24/7 · 7 concurrent sessions" },
    { label: "Outbound impact", value: "+30% customer retention (feedback & sales)" },
  ],
  links: [],
  note: "Architecture reflects the production Bonn Main Router Voice AI workflow graph shown in Fig. 8; brand RAG scenario previews are illustrative.",
};

export const caseStudies = [
  bonnAi,
  commerceIntelligence,
  ecommerceAutomation,
  leadAutomation,
  reconciliation,
  smartTollSystem,
  bonnVoiceRouter,
];

export const additionalWork = [
  {
    name: "Bonn Website",
    context: "Corporate & brand web platform · Bonn Nutrients",
    points: [
      "Official web presence for Bonn Nutrients (www.bonn.in)",
      "Integrated lead-capture forms and departmental routing",
      "Automated async confirmation emails & WhatsApp triggers",
      "Connected to automated 10 AM & 2 PM Excel lead reporting",
    ],
    link: { label: "www.bonn.in", href: "https://www.bonn.in/" },
  },
  {
    name: "House of Veda Website",
    context: "D2C e-commerce storefront & conversational AI",
    points: [
      "Full-stack e-commerce website (www.houseofveda.com)",
      "Agentic AI shopping sales chatbot & product discovery",
      "WhatsApp chatbot with intent classification",
      "Automated query, complaint & campaign engagement flows",
    ],
    link: { label: "www.houseofveda.com", href: "https://www.houseofveda.com/" },
  },
  {
    name: "La Romaire Website",
    context: "3D Shopify e-commerce storefront",
    points: [
      "3D Shopify e-commerce website (www.laromaire.com)",
      "Customer segmentation on purchase history & SKU behaviour",
      "Google Analytics session monitoring",
      "Automated 30m, 1h & 3h checkout recovery follow-ups",
    ],
    link: { label: "www.laromaire.com", href: "https://www.laromaire.com/" },
  },
  {
    name: "Fabxpert Metal",
    context: "UAE metal manufacturing business",
    points: [
      "Next.js website development",
      "Lead capture funnel",
      "Automated email templates",
      "Personalised AI-assisted outreach",
    ],
    link: { label: "www.fabxpertmetal.ae", href: "https://www.fabxpertmetal.ae/" },
  },
  {
    name: "Shudhi Herbals",
    context: "Shopify storefront",
    points: [
      "Shopify e-commerce website",
      "3D product presentation",
      "LangChain-based RAG sales chatbot",
    ],
    link: { label: "www.shudhiherbals.com", href: "https://www.shudhiherbals.com/" },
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
