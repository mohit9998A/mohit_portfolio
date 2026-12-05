"use client";

import { ArrowLeftRight, Expand, PhoneForwarded } from "lucide-react";
import Image from "next/image";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import voiceAgentGraphImg from "@/assets/bonn-voice-agent-router.png";
import { MediaPreviewModal, type MediaPreviewPayload } from "@/components/ui/media-preview-modal";
import { cn } from "@/lib/cn";
import styles from "./voice-router-system.module.css";

type TabId = "workflow" | "agents";

const TABS: { id: TabId; code: string; label: string; summary: string }[] = [
  {
    id: "workflow",
    code: "01",
    label: "Live Workflow Preview",
    summary: "Bonn Main Router workflow graph (voiceagent.png) across 6 specialist voice agents & human transfer paths",
  },
  {
    id: "agents",
    code: "02",
    label: "Agent Nodes, Brand RAG & CRM",
    summary: "Interactive inspector for Bonn Group child-company RAG knowledge bases, CRM sync & outbound retention calls",
  },
];

const METRICS = [
  { value: "300+", label: "Inbound calls 24/7", detail: "Autonomous receptionist" },
  { value: "7", label: "Concurrent sessions", detail: "Parallel live calls" },
  { value: "+30%", label: "Customer retention", detail: "Outbound feedback & sales" },
  { value: "6+", label: "Group brands & agents", detail: "Dedicated grounded RAG" },
] as const;

const VOICE_GRAPH_PAYLOAD: MediaPreviewPayload = {
  eyebrow: "Case Study 07 · Production Voice Workflow",
  title: "Bonn Main Router — Multi-Agent Voice AI Architecture",
  description:
    "Workflow orchestrating inbound receptionist intent classification, 6 specialist department agents with bidirectional re-routing, Bonn Group child-brand RAG grounding and warm live transfers (+91 161 661 7700).",
  slides: [
    {
      kind: "image",
      label: "Bonn Main Router Graph",
      src: voiceAgentGraphImg,
      alt: "Multi-Agent Voice AI Router architecture starting at Bonn Main Router Receptionist and branching to Customer Support, Retailer/Distributor, HR, Internal Employee Support, Escalation and Fallback agents",
      caption:
        "Production workflow diagram (voiceagent.png): Bonn Main Router -> Customer Support, Retailer/Distributor, HR, Internal Helpdesk, Escalation & Fallback agents.",
    },
  ],
};

type AgentId =
  | "router"
  | "support"
  | "retailer"
  | "hr"
  | "internal"
  | "escalation"
  | "fallback";

const WORKFLOW_AGENTS: {
  id: AgentId;
  code: string;
  name: string;
  roleTitle: string;
  inboundCondition: string;
  returnCondition: string;
  transferCondition: string;
  focus: string;
}[] = [
  {
    id: "router",
    code: "CORE",
    name: "Bonn Main Router",
    roleTitle: "AI Receptionist for Bonn Nutrient Pvt Ltd",
    inboundCondition: "Entry point for all 300+ daily inbound calls (24/7)",
    returnCondition: "Accepts bidirectional re-routes whenever caller intent shifts mid-call",
    transferCondition: "Dispatches across 6 specialist nodes based on brand & department",
    focus:
      "Acts as the central receptionist, greeting callers, identifying both Bonn Group child company and department intent, and orchestrating specialist hand-offs seamlessly.",
  },
  {
    id: "support",
    code: "AG-01",
    name: "Customer Support Agent",
    roleTitle: "Customer Support Executive · Consumer Inquiries",
    inboundCondition: "Customer — Product / Order / Complaint",
    returnCondition: "Not Customer Support / Redirect to Main Router",
    transferCondition: "Customer issue needs human intervention -> Transfer",
    focus:
      "Resolves product quality questions, order status checks and complaints using isolated child-company RAG documentation, logging dispositions directly into CRM.",
  },
  {
    id: "retailer",
    code: "AG-02",
    name: "Retailer / Distributor Agent",
    roleTitle: "Business Support Executive · B2B Trade",
    inboundCondition: "Retail / Distributor Business Inquiry",
    returnCondition: "Retail / Distributor flow completed or redirected",
    transferCondition: "Trade case needs Sales Team -> Transfer",
    focus:
      "Qualifies B2B dealership, wholesale stock and distributor trade inquiries across regional territories, pushing qualified leads straight to the CRM sales pipeline.",
  },
  {
    id: "hr",
    code: "AG-03",
    name: "HR / Job Application Agent",
    roleTitle: "HR Recruitment Voice Desk",
    inboundCondition: "Career and Job Inquiry",
    returnCondition: "HR query completed or different topic requested",
    transferCondition: "Candidate needs Human HR -> Transfer",
    focus:
      "Handles recruitment inquiries, open role details and candidate intake without pulling HR staff away from interviews.",
  },
  {
    id: "internal",
    code: "AG-04",
    name: "Internal Employee Support Agent",
    roleTitle: "Internal Helpdesk Assistant",
    inboundCondition: "Internal Employee Support Request",
    returnCondition: "Internal issue resolved or re-routed",
    transferCondition: "Employee case needs human assistance -> Transfer",
    focus:
      "Supports Bonn internal staff with rapid policy/helpdesk triage before escalating critical workplace blockers to human administrators.",
  },
  {
    id: "escalation",
    code: "AG-05",
    name: "Escalation / Human Transfer Agent",
    roleTitle: "Senior Escalation Coordinator",
    inboundCondition: "Human Assistance Required",
    returnCondition: "Re-route After Escalation",
    transferCondition: "Escalate directly to live support desk (+91 161 661 7700)",
    focus:
      "Verifies caller context and summarizes prior AI conversation + CRM ticket details prior to bridging warm transfers to live support teams.",
  },
  {
    id: "fallback",
    code: "AG-06",
    name: "Fallback / Confused Caller Agent",
    roleTitle: "Clarification & Disambiguation Protocol",
    inboundCondition: "Unclear or Unclassified Intent",
    returnCondition: "Intent Now Clear — Re-Route back to Bonn Main Router",
    transferCondition: "Unable to Classify — Human Transfer",
    focus:
      "Prompts ambiguous or multi-brand callers concisely, establishes department & brand intent cleanly, and routes them back into the main router graph.",
  },
];

const CHILD_BRANDS = [
  {
    name: "House of Veda (HOV)",
    kb: "HOV Organic D2C & Product Catalog RAG",
    scope: "Organic grocery SKUs, direct-to-consumer order status, customer support and CRM retention follow-ups.",
  },
  {
    name: "La Americana",
    kb: "La Americana Gourmet Bakery RAG",
    scope: "Specialty breads, burger buns, wraps, distributor inquiries and retail store support.",
  },
  {
    name: "Bonn Bread",
    kb: "Bonn Daily Bread & Portfolio RAG",
    scope: "Fresh daily bread SKUs, nutritional specs, dealer supply inquiries and feedback capture.",
  },
  {
    name: "Bonn Biscuit",
    kb: "Bonn Biscuits & Cookies Line RAG",
    scope: "FMCG biscuit SKUs, wholesale case inquiries, trade schemes and CRM campaign sync.",
  },
  {
    name: "Choice",
    kb: "Choice Value Range RAG",
    scope: "Mass-market bakery & biscuit product queries, regional retailer routing and trade lead capture.",
  },
  {
    name: "La Gourmet",
    kb: "La Gourmet Premium Collection RAG",
    scope: "Artisanal product guidance, gifting & HORECA inquiries grounded strictly in verified product specs.",
  },
] as const;

export function VoiceRouterSystem() {
  const [activeTab, setActiveTab] = useState<TabId>("workflow");
  const [selectedAgent, setSelectedAgent] = useState<AgentId>("router");
  const [selectedBrandIdx, setSelectedBrandIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState<MediaPreviewPayload | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const currentTab = TABS.find((t) => t.id === activeTab)!;
  const activeAgent = WORKFLOW_AGENTS.find((a) => a.id === selectedAgent)!;
  const activeBrand = CHILD_BRANDS[selectedBrandIdx] ?? CHILD_BRANDS[0];

  const selectTab = (id: TabId, index: number) => {
    setActiveTab(id);
    tabRefs.current[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = TABS.length - 1;
    let next: number;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    const target = TABS[next];
    selectTab(target.id, next);
    tabRefs.current[next]?.focus();
  };

  return (
    <figure aria-labelledby={`${baseId}-caption`} className={cn(styles.root, "corner-marks bg-bg p-4 sm:p-6 lg:p-8")}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pb-4">
        <p id={`${baseId}-caption`} className="label-mono text-fg-2">
          Fig. 8 — Bonn Main Router &amp; Multi-Brand Voice AI workflow
        </p>
        <p className="meta-mono text-fg-3">24/7 Inbound + Outbound CRM Voice Intelligence</p>
      </div>

      {/* Responsive 2->4 column production impact strip */}
      <dl className={cn(styles.metricGrid, "mt-5")}>
        {METRICS.map((item) => (
          <div key={item.label} className="border border-line bg-raised p-3.5 sm:p-4">
            <dt className="label-mono text-fg-3">{item.label}</dt>
            <dd className={cn(styles.metricValue, "tabular mt-1.5 font-display font-semibold tracking-[-0.03em] text-fg")}>
              {item.value}
            </dd>
            <dd className="meta-mono mt-1 text-accent">{item.detail}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 overflow-hidden border border-line-strong bg-raised">
        <div role="tablist" aria-label="Voice AI Router engineering views" className={styles.tablist}>
          {TABS.map((tab, index) => {
            const selected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`${baseId}-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(tab.id, index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={styles.tab}
              >
                <span className={styles.tabIndex}>{tab.code}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="border-b border-line bg-sunken/70 px-4 py-3 sm:px-6">
          <p className="meta-mono text-fg-2">{currentTab.summary}</p>
        </div>

        {/* View 1: Real voiceagent.png Workflow Preview + Architecture Summary */}
        <div
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-workflow`}
          hidden={activeTab !== "workflow"}
          tabIndex={activeTab === "workflow" ? 0 : undefined}
        >
          <div className="min-w-0 space-y-5 p-4 sm:p-6">
            <div className="overflow-hidden border border-line-strong bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-sunken px-3.5 py-2.5 sm:px-4">
                <p className="label-mono text-fg-2">Production Multi-Agent Call Flow — voiceagent.png</p>
                <button
                  type="button"
                  onClick={() => setModalOpen(VOICE_GRAPH_PAYLOAD)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 border border-line-strong bg-raised px-3 py-1 text-[0.75rem] font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <Expand aria-hidden strokeWidth={1.75} className="size-3.5 text-accent" />
                  <span>Expand Full Graph</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(VOICE_GRAPH_PAYLOAD)}
                aria-label="Open full-size preview of the Bonn Main Router Voice AI workflow diagram"
                className="group block w-full bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="w-full overflow-hidden">
                  <Image
                    src={voiceAgentGraphImg}
                    alt="Bonn Main Router Multi-Agent Voice AI workflow graph linking Receptionist router to 6 specialized department and escalation agents"
                    placeholder="blur"
                    sizes="(min-width: 1280px) 1100px, 94vw"
                    className="block h-auto w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.01] sm:p-4"
                  />
                </div>
              </button>
            </div>

            <div className={styles.summaryGrid}>
              <div className="border border-line bg-bg p-4">
                <p className="label-mono text-accent">01 · Receptionist Router</p>
                <p className="mt-1.5 font-display text-[0.95rem] font-semibold text-fg">
                  Department &amp; Escalation Mesh
                </p>
                <p className="mt-1.5 text-small text-fg-2">
                  Routes Customer Support, Retailer/Distributor, HR, Internal Helpdesk, Escalation and Fallback calls
                  with bidirectional loops and live human transfer.
                </p>
              </div>
              <div className="border border-line bg-bg p-4">
                <p className="label-mono text-accent">02 · Grounded Brand RAG</p>
                <p className="mt-1.5 font-display text-[0.95rem] font-semibold text-fg">
                  Bonn Group Child Companies
                </p>
                <p className="mt-1.5 text-small text-fg-2">
                  Dedicated RAG knowledge bases for House of Veda (HOV), La Americana, Bonn Bread, Bonn Biscuit,
                  Choice and La Gourmet ensure verified answers.
                </p>
              </div>
              <div className="border border-line bg-bg p-4">
                <p className="label-mono text-accent">03 · CRM &amp; Outbound AI</p>
                <p className="mt-1.5 font-display text-[0.95rem] font-semibold text-fg">
                  +30% Customer Retention
                </p>
                <p className="mt-1.5 text-small text-fg-2">
                  Synchronized with existing CRM to log calls automatically while outbound feedback and sales voice
                  agents lift customer retention by 30%.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* View 2: Interactive Agent & Child-Brand RAG Inspector */}
        <div
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-agents`}
          hidden={activeTab !== "agents"}
          tabIndex={activeTab === "agents" ? 0 : undefined}
        >
          <div className="min-w-0 space-y-6 p-4 sm:p-6">
            <div className={styles.agentSplit}>
              <div>
                <p className="label-mono mb-3 text-fg-3">Select workflow node to inspect transitions</p>
                <div className="grid gap-2">
                  {WORKFLOW_AGENTS.map((agent) => {
                    const selected = agent.id === selectedAgent;
                    return (
                      <button
                        key={agent.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedAgent(agent.id)}
                        className={cn(
                          "flex flex-wrap items-baseline justify-between gap-2 border px-3.5 py-2.5 text-left transition-colors",
                          selected ? "border-accent bg-accent-wash" : "border-line bg-bg hover:border-fg-3",
                        )}
                      >
                        <span className="flex min-w-0 items-baseline gap-2.5">
                          <span className={cn("label-mono shrink-0", selected ? "text-accent" : "text-fg-3")}>
                            {agent.code}
                          </span>
                          <span className="truncate font-display text-[0.9375rem] font-semibold text-fg">
                            {agent.name}
                          </span>
                        </span>
                        <span className="meta-mono text-fg-3">{agent.roleTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border border-line-strong bg-sunken/70 p-4 sm:p-5" aria-live="polite">
                <p className="label-mono text-accent">
                  {activeAgent.code} · {activeAgent.roleTitle}
                </p>
                <p className="mt-1.5 font-display text-[1.125rem] font-semibold text-fg">{activeAgent.name}</p>
                <p className="mt-2.5 text-small text-fg-2">{activeAgent.focus}</p>

                <dl className="mt-4 space-y-2.5 border-t border-line pt-4">
                  <div className="border border-line bg-raised p-3">
                    <dt className="label-mono text-fg-3">Inbound trigger</dt>
                    <dd className="meta-mono mt-1 text-fg">{activeAgent.inboundCondition}</dd>
                  </div>
                  <div className="border border-line bg-raised p-3">
                    <dt className="label-mono flex items-center gap-1.5 text-fg-3">
                      <ArrowLeftRight aria-hidden className="size-3.5 shrink-0 text-accent" />
                      <span>Bidirectional re-route</span>
                    </dt>
                    <dd className="meta-mono mt-1 text-fg">{activeAgent.returnCondition}</dd>
                  </div>
                  <div className="border border-line bg-raised p-3">
                    <dt className="label-mono flex items-center gap-1.5 text-fg-3">
                      <PhoneForwarded aria-hidden className="size-3.5 shrink-0 text-accent" />
                      <span>Human hand-off</span>
                    </dt>
                    <dd className="meta-mono mt-1 text-fg">{activeAgent.transferCondition}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Child-Company RAG Knowledge Bases */}
            <div className="border-t border-line pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="label-mono text-fg-3">Bonn Group Child Companies — Grounded RAG Knowledge Bases</p>
                <p className="meta-mono text-accent">Synchronized with CRM + Outbound Retention AI</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {CHILD_BRANDS.map((brand, idx) => {
                  const selected = idx === selectedBrandIdx;
                  return (
                    <button
                      key={brand.name}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedBrandIdx(idx)}
                      className={cn(
                        "min-h-[38px] border px-3 py-1.5 text-[0.8125rem] font-medium transition-colors",
                        selected ? "border-accent bg-accent-wash text-fg" : "border-line-strong bg-bg text-fg-2 hover:text-fg",
                      )}
                    >
                      {brand.name}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 border border-line bg-bg p-4" aria-live="polite">
                <p className="label-mono text-accent">{activeBrand.kb}</p>
                <p className="mt-1 text-small text-fg-2">{activeBrand.scope}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="meta-mono mt-3 text-fg-3">
        Production workflow diagram (`voiceagent.png`) showing Bonn Main Router, 6 specialized department/escalation
        agents, child-brand RAG grounding across Bonn Group companies, CRM sync and outbound retention campaigns.
      </figcaption>

      <MediaPreviewModal item={modalOpen} onClose={() => setModalOpen(null)} />
    </figure>
  );
}
