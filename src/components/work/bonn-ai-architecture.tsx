"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";

type RowId = "voice" | "analyst" | "viz" | "workflow" | "whatsapp" | "mcp";

type Row = {
  id: RowId;
  label: string;
  kind: "Agent" | "Interface" | "Connector";
  tools: string[];
  result: string;
  detail: string;
};

const ROWS: Row[] = [
  {
    id: "voice",
    label: "Voice Agent",
    kind: "Agent",
    tools: ["Real-time voice AI", "3 languages"],
    result: "Spoken responses",
    detail: "Handles live voice conversations with the assistant, supporting 10+ concurrent calls in three languages.",
  },
  {
    id: "analyst",
    label: "Data Analyst",
    kind: "Agent",
    tools: ["Power BI ×4", "DAX", "Microsoft Graph API", "GraphQL"],
    result: "Answers and root-cause analysis",
    detail:
      "Retrieves data from four Power BI dashboards through Microsoft Graph API and GraphQL using DAX, and runs cross-dashboard root-cause analysis.",
  },
  {
    id: "viz",
    label: "Visualization Agent",
    kind: "Agent",
    tools: ["Python"],
    result: "Charts in the conversation",
    detail: "Generates Python-powered visualizations from the data retrieved for a question.",
  },
  {
    id: "workflow",
    label: "Workflow Agent",
    kind: "Agent",
    tools: ["n8n", "Outlook", "Calendar", "Teams", "Contacts"],
    result: "Meetings, reminders, follow-ups",
    detail:
      "Automates scheduling, reminders, mailbox organization and meeting follow-ups across Microsoft 365 workspace services using n8n.",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    kind: "Interface",
    tools: ["WhatsApp messaging"],
    result: "Replies in WhatsApp",
    detail: "Gives employees access to Bonn AI from WhatsApp, alongside the main assistant interface and voice.",
  },
  {
    id: "mcp",
    label: "MCP Connectors",
    kind: "Connector",
    tools: ["SAP S/4HANA", "Darwinbox", "Excel", "PowerPoint", "Word"],
    result: "Records and documents",
    detail:
      "Custom Model Context Protocol connectors that let the assistant work with SAP S/4HANA, Darwinbox, Excel, PowerPoint and Word.",
  },
];

const LANES = ["User", "Bonn AI Orchestrator", "Specialized Agents", "Enterprise Tools", "Results"];
const COLUMNS =
  "grid-cols-[minmax(0,0.85fr)_2.25rem_minmax(0,1fr)_2.25rem_minmax(0,1.15fr)_2.25rem_minmax(0,1.55fr)_2.25rem_minmax(0,1.05fr)]";

/** Horizontal connector with an arrowhead; replays a single pulse when its row is selected. */
function Wire({ lit, className }: { lit: boolean; className?: string }) {
  return (
    <span aria-hidden className={cn("relative block h-full min-h-4", className)}>
      <span
        className={cn(
          "absolute inset-x-0 top-1/2 h-px -translate-y-1/2 transition-colors duration-200",
          lit ? "bg-accent" : "bg-line-strong",
        )}
      />
      <span
        className={cn(
          "absolute right-0 top-1/2 size-1.5 -translate-y-1/2 rotate-45 border-r border-t transition-colors duration-200",
          lit ? "border-accent" : "border-line-strong",
        )}
      />
      {lit ? <span className="wire-pulse absolute top-1/2 h-0.5 w-3 -translate-y-1/2 bg-accent" /> : null}
    </span>
  );
}

export function BonnAiArchitecture() {
  const [selected, setSelected] = useState<RowId>("analyst");
  const current = ROWS.find((row) => row.id === selected)!;

  return (
    <figure aria-labelledby="bonn-ai-architecture-caption" className="corner-marks p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p id="bonn-ai-architecture-caption" className="label-mono text-fg-2">
          Fig. 2 — Request flow through Bonn AI
        </p>
        <p className="meta-mono text-fg-3">Select an agent to trace its path</p>
      </div>

      {/* ── Desktop: five-lane swimlane ─────────────────────────────── */}
      <div className="mt-8 hidden lg:block">
        <div className={cn("grid items-end pb-3", COLUMNS)}>
          {LANES.map((lane, index) => (
            <p
              key={lane}
              className="label-mono text-fg-3"
              style={{ gridColumn: `${index * 2 + 1} / span 1` }}
            >
              {lane}
            </p>
          ))}
        </div>

        <div className={cn("grid gap-y-2 border-t border-line pt-4", COLUMNS)} style={{ gridTemplateRows: "repeat(6, minmax(3.75rem, auto))" }}>
          {/* User */}
          <div className="col-start-1 row-span-6 row-start-1 flex flex-col justify-center border border-line-strong bg-raised p-4">
            <p className="font-display text-[1.0625rem] font-semibold">Employees</p>
            <p className="meta-mono mt-1 text-fg-3">400+ users</p>
            <p className="meta-mono mt-4 text-fg-2">Unified AI interface, voice and WhatsApp</p>
          </div>
          <div className="col-start-2 row-span-6 row-start-1">
            <Wire lit />
          </div>

          {/* Orchestrator */}
          <div className="col-start-3 row-span-6 row-start-1 flex flex-col justify-center border border-accent/60 bg-sunken p-4 shadow-[inset_3px_0_0_var(--accent)]">
            <p className="label-mono text-accent">Core</p>
            <p className="mt-1 font-display text-[1.0625rem] font-semibold">Bonn AI Orchestrator</p>
            <p className="meta-mono mt-3 text-fg-2">Self-hosted open-weight LLM</p>
            <p className="meta-mono mt-1 text-fg-3">Routes each request to a specialised agent</p>
          </div>

          {ROWS.map((row, index) => {
            const lit = row.id === selected;
            const gridRow = `${index + 1} / span 1`;
            return (
              <div key={row.id} className="contents">
                <div className="col-start-4" style={{ gridRow }}>
                  <Wire key={`${row.id}-${lit}`} lit={lit} />
                </div>
                <button
                  type="button"
                  aria-pressed={lit}
                  aria-controls="bonn-ai-inspector"
                  onClick={() => setSelected(row.id)}
                  className={cn(
                    "col-start-5 flex flex-col items-start justify-center border px-3.5 py-2.5 text-left transition-[border-color,background-color] duration-200",
                    lit ? "border-accent bg-accent-wash" : "border-line-strong bg-raised hover:border-fg-3",
                  )}
                  style={{ gridRow }}
                >
                  <span className={cn("label-mono", lit ? "text-accent" : "text-fg-3")}>{row.kind}</span>
                  <span className="mt-0.5 text-small font-medium text-fg">{row.label}</span>
                </button>
                <div className="col-start-6" style={{ gridRow }}>
                  <Wire key={`${row.id}-t-${lit}`} lit={lit} />
                </div>
                <div
                  className={cn(
                    "col-start-7 flex items-center pl-3 transition-opacity duration-200",
                    lit ? "opacity-100" : "opacity-55",
                  )}
                  style={{ gridRow }}
                >
                  <p className="meta-mono text-fg">{row.tools.join(" · ")}</p>
                </div>
                <div className="col-start-8" style={{ gridRow }}>
                  <Wire key={`${row.id}-r-${lit}`} lit={lit} />
                </div>
                <div
                  className={cn(
                    "col-start-9 flex items-center pl-3 transition-opacity duration-200",
                    lit ? "opacity-100" : "opacity-55",
                  )}
                  style={{ gridRow }}
                >
                  <p className="text-small text-fg">{row.result}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div
          id="bonn-ai-inspector"
          aria-live="polite"
          className="mt-6 grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-8 border-t border-line pt-5"
        >
          <div>
            <p className="label-mono text-accent">Selected — {current.kind}</p>
            <p className="mt-1.5 font-display text-[1.25rem] font-semibold tracking-[-0.02em]">{current.label}</p>
          </div>
          <p className="max-w-[62ch] text-small text-fg-2">{current.detail}</p>
        </div>
      </div>

      {/* ── Mobile / tablet: vertical spine with an accordion per agent ─ */}
      <div className="mt-6 lg:hidden">
        <div className="border border-line-strong bg-raised p-4">
          <p className="label-mono text-fg-3">User</p>
          <p className="mt-1 font-display font-semibold">Employees — 400+ users</p>
          <p className="meta-mono mt-1 text-fg-2">Unified AI interface, voice and WhatsApp</p>
        </div>
        <div aria-hidden className="ml-5 h-6 w-px bg-accent" />
        <div className="border border-accent/60 bg-sunken p-4 shadow-[inset_3px_0_0_var(--accent)]">
          <p className="label-mono text-accent">Core</p>
          <p className="mt-1 font-display font-semibold">Bonn AI Orchestrator</p>
          <p className="meta-mono mt-1 text-fg-2">Self-hosted open-weight LLM routing each request</p>
        </div>
        <div aria-hidden className="ml-5 h-6 w-px bg-line-strong" />

        <ul className="relative ml-5 border-l border-line-strong">
          {ROWS.map((row) => {
            const open = row.id === selected;
            return (
              <li key={row.id} className="relative pb-2 pl-5 last:pb-0">
                <span
                  aria-hidden
                  className={cn("absolute left-0 top-7 h-px w-5", open ? "bg-accent" : "bg-line-strong")}
                />
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`bonn-ai-m-${row.id}`}
                  onClick={() => setSelected(row.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 border px-4 py-3 text-left transition-colors duration-200",
                    open ? "border-accent bg-accent-wash" : "border-line-strong bg-raised",
                  )}
                >
                  <span>
                    <span className={cn("label-mono block", open ? "text-accent" : "text-fg-3")}>{row.kind}</span>
                    <span className="mt-0.5 block text-small font-medium text-fg">{row.label}</span>
                  </span>
                  <ChevronDown
                    aria-hidden
                    strokeWidth={1.5}
                    className={cn("size-4 shrink-0 text-fg-3 transition-transform duration-200", open && "rotate-180")}
                  />
                </button>
                <div
                  id={`bonn-ai-m-${row.id}`}
                  hidden={!open}
                  className="border-x border-b border-line px-4 py-4"
                >
                  <p className="text-small text-fg-2">{row.detail}</p>
                  <dl className="mt-4 grid gap-3">
                    <div>
                      <dt className="label-mono text-fg-3">Enterprise tools</dt>
                      <dd className="meta-mono mt-1 text-fg">{row.tools.join(" · ")}</dd>
                    </div>
                    <div>
                      <dt className="label-mono text-fg-3">Result</dt>
                      <dd className="mt-1 text-small text-fg">{row.result}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </figure>
  );
}
