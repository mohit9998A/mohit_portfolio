"use client";

import { type CSSProperties, useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import styles from "./hero-schematic.module.css";

type AgentId = "voice" | "whatsapp" | "analyst" | "viz" | "workflow" | "mcp";
type NodeId = AgentId | "core";

type SchematicNode = {
  id: AgentId;
  code: string;
  label: string;
  description: string;
  /** Inbound nodes are channels: their pulse travels toward the orchestrator. */
  order: number;
  radial: { x: number; y: number; path: string };
  stacked: { x: number; y: number; path: string };
};

// Radial canvas 520×500, orchestrator at (260, 250). Stacked canvas 340×560, orchestrator at (170, 56).
const NODES: SchematicNode[] = [
  {
    id: "voice",
    code: "Ch 1 / Channel",
    label: "Voice Agent",
    description: "Holds real-time voice conversations — 10+ concurrent calls with support for three languages.",
    order: 0,
    radial: { x: 130, y: 84, path: "M130 84 V156 Q130 166 140 166 H250 Q260 166 260 176 V250" },
    stacked: { x: 82, y: 205, path: "M82 205 H160 Q170 205 170 195 V56" },
  },
  {
    id: "whatsapp",
    code: "Ch 2 / Channel",
    label: "WhatsApp Interface",
    description: "Lets employees reach the assistant from WhatsApp, without opening another tool.",
    order: 1,
    radial: { x: 390, y: 84, path: "M390 84 V156 Q390 166 380 166 H270 Q260 166 260 176 V250" },
    stacked: { x: 258, y: 205, path: "M258 205 H180 Q170 205 170 195 V56" },
  },
  {
    id: "analyst",
    code: "Ag 1 / Agent",
    label: "Data Analyst Agent",
    description: "Queries four Power BI dashboards with DAX and traces root causes across them.",
    order: 2,
    radial: { x: 78, y: 250, path: "M260 250 H78" },
    stacked: { x: 82, y: 350, path: "M170 56 V340 Q170 350 160 350 H82" },
  },
  {
    id: "viz",
    code: "Ag 2 / Agent",
    label: "Visualization Agent",
    description: "Turns the data it retrieves into Python-generated charts inside the conversation.",
    order: 3,
    radial: { x: 442, y: 250, path: "M260 250 H442" },
    stacked: { x: 258, y: 350, path: "M170 56 V340 Q170 350 180 350 H258" },
  },
  {
    id: "workflow",
    code: "Ag 3 / Agent",
    label: "Workflow Agent",
    description: "Runs n8n automations across Outlook, Calendar, Teams and Contacts — scheduling, reminders and follow-ups.",
    order: 4,
    radial: { x: 130, y: 416, path: "M260 250 V324 Q260 334 250 334 H140 Q130 334 130 344 V416" },
    stacked: { x: 82, y: 495, path: "M170 56 V485 Q170 495 160 495 H82" },
  },
  {
    id: "mcp",
    code: "Cx / Connector",
    label: "MCP Connectors",
    description: "Custom Model Context Protocol connectors for SAP S/4HANA, Darwinbox, Excel, PowerPoint and Word.",
    order: 5,
    radial: { x: 390, y: 416, path: "M260 250 V324 Q260 334 270 334 H380 Q390 334 390 344 V416" },
    stacked: { x: 258, y: 495, path: "M170 56 V485 Q170 495 180 495 H258" },
  },
];

const CORE_DESCRIPTION =
  "Receives every request from voice and WhatsApp, decides which specialised agent or connector should handle it, and composes the answer.";

const JUNCTIONS = {
  radial: [
    [260, 166],
    [260, 334],
  ],
  stacked: [
    [170, 205],
    [170, 350],
    [170, 495],
  ],
} as const;

const pct = (value: number, total: number) => `${((value / total) * 100).toFixed(3)}%`;

export function HeroSchematic() {
  const [hovered, setHovered] = useState<NodeId | null>(null);
  const [pinned, setPinned] = useState<NodeId | null>(null);
  const [intro, setIntro] = useState(true);

  // The intro sequence plays once, then hands control to the visitor.
  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 3800);
    return () => window.clearTimeout(timer);
  }, []);

  const active = hovered ?? pinned;
  const isLit = (id: AgentId) => active === "core" || active === id;

  const bind = (id: NodeId) => ({
    onMouseEnter: () => setHovered(id),
    onMouseLeave: () => setHovered(null),
    onFocus: () => setHovered(id),
    onBlur: () => setHovered(null),
    onClick: () => setPinned((current) => (current === id ? null : id)),
    "aria-pressed": pinned === id,
  });

  const readout =
    active && active !== "core"
      ? NODES.find((node) => node.id === active)!
      : { code: "Core / Orchestrator", label: "Bonn AI Orchestrator", description: CORE_DESCRIPTION };

  const renderLayer = (layout: "radial" | "stacked") => (
    <svg
      className={cn(styles.svg, styles[layout])}
      viewBox={layout === "radial" ? "0 0 520 500" : "0 0 340 560"}
      aria-hidden
      focusable="false"
    >
      {NODES.map((node, index) => (
        <g key={node.id} style={{ "--n": index, "--order": node.order } as CSSProperties}>
          <path
            className={cn(styles.wire, isLit(node.id) && styles.lit)}
            d={node[layout].path}
            pathLength={1}
          />
          <path
            className={cn(styles.pulse, isLit(node.id) && styles.lit)}
            d={node[layout].path}
            pathLength={1}
          />
        </g>
      ))}
      {JUNCTIONS[layout].map(([x, y]) => (
        <rect key={`${x}-${y}`} className={styles.junction} x={x - 3} y={y - 3} width={6} height={6} />
      ))}
    </svg>
  );

  return (
    <figure
      className={cn(styles.root, intro && styles.intro)}
      data-active={active ?? undefined}
      aria-labelledby="schematic-caption"
    >
      <div className="corner-marks p-3 sm:p-5">
        <div className="flex items-baseline justify-between gap-4 pb-3">
          <p id="schematic-caption" className="label-mono text-fg-2">
            Fig. 1 — Bonn AI architecture
          </p>
          <p className="meta-mono hidden text-fg-3 xs:block">Schematic</p>
        </div>

        <div className={styles.canvas}>
          {renderLayer("radial")}
          {renderLayer("stacked")}

          <button
            type="button"
            className={cn(styles.node, styles.core)}
            data-lit={active === "core" ? "" : undefined}
            aria-describedby="schematic-desc-core"
            {...bind("core")}
          >
            <span className={styles.code}>Core / Orchestrator</span>
            <span className={styles.coreLabel}>Bonn AI</span>
          </button>

          {NODES.map((node, index) => (
            <button
              key={node.id}
              type="button"
              className={styles.node}
              data-lit={isLit(node.id) ? "" : undefined}
              aria-describedby={`schematic-desc-${node.id}`}
              style={
                {
                  "--rx": pct(node.radial.x, 520),
                  "--ry": pct(node.radial.y, 500),
                  "--sx": pct(node.stacked.x, 340),
                  "--sy": pct(node.stacked.y, 560),
                  "--n": index,
                } as CSSProperties
              }
              {...bind(node.id)}
            >
              <span className={styles.code}>{node.code}</span>
              <span className={styles.label}>{node.label}</span>
            </button>
          ))}
        </div>

        {/* Visual readout (screen readers get each node's description directly) */}
        <div className={cn(styles.readout, "mt-4 border-t border-line pt-4")} aria-hidden>
          <div key={readout.label} className={styles.readoutBody}>
            <p className="label-mono text-accent">{readout.code}</p>
            <p className="mt-1.5 font-display text-[1.0625rem] font-semibold tracking-[-0.015em]">
              {readout.label}
            </p>
            <p className="mt-1 max-w-[52ch] text-small text-fg-2">{readout.description}</p>
          </div>
        </div>
      </div>

      <figcaption className="meta-mono mt-3 text-fg-3">
        Hover or tap a node to inspect it. Illustrative schematic — not live telemetry.
      </figcaption>

      <div className="sr-only">
        <p id="schematic-desc-core">{CORE_DESCRIPTION}</p>
        {NODES.map((node) => (
          <p key={node.id} id={`schematic-desc-${node.id}`}>
            {node.description}
          </p>
        ))}
      </div>
    </figure>
  );
}
