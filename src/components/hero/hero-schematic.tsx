"use client";

import Image from "next/image";
import { type CSSProperties, useState } from "react";

import heroPortrait from "@/assets/mohit-dutta-hero.jpg";
import { cn } from "@/lib/cn";
import styles from "./hero-schematic.module.css";

type AgentId = "voice" | "bonn" | "analyst" | "viz" | "toll" | "automation";
type NodeId = AgentId | "core";

type SchematicNode = {
  id: AgentId;
  code: string;
  label: string;
  description: string;
  order: number;
  radial: { x: number; y: number; path: string };
  stacked: { x: number; y: number; path: string };
};

// Radial canvas 520×370 centered at (260, 185). Stacked canvas 340×550 centered at (170, 56).
const NODES: SchematicNode[] = [
  {
    id: "voice",
    code: "07 · Voice AI",
    label: "Multi-Agent Voice Agent",
    description: "Main AI Receptionist routing 300+ inbound calls 24/7 (7 concurrent), 6 Bonn Group brand RAGs & +30% retention.",
    order: 0,
    radial: { x: 130, y: 48, path: "M130 48 V98 Q130 108 140 108 H250 Q260 108 260 118 V185" },
    stacked: { x: 82, y: 205, path: "M82 205 H160 Q170 205 170 195 V56" },
  },
  {
    id: "bonn",
    code: "01 · Enterprise",
    label: "Bonn AI Orchestrator",
    description: "Self-hosted open-weight LLM assistant serving 400+ employees across SAP S/4HANA, Darwinbox & M365.",
    order: 1,
    radial: { x: 390, y: 48, path: "M390 48 V98 Q390 108 380 108 H270 Q260 108 260 118 V185" },
    stacked: { x: 258, y: 205, path: "M258 205 H180 Q170 205 170 195 V56" },
  },
  {
    id: "analyst",
    code: "01 · Analytics",
    label: "Data Analyst Agent",
    description: "Queries 4 Power BI dashboards via Microsoft Graph API & GraphQL using DAX for automated root-cause analysis.",
    order: 2,
    radial: { x: 74, y: 185, path: "M260 185 H74" },
    stacked: { x: 82, y: 345, path: "M170 56 V335 Q170 345 160 345 H82" },
  },
  {
    id: "viz",
    code: "01 · Charts",
    label: "Visualization Agent",
    description: "Turns retrieved warehouse and dashboard metrics into Python visualizations directly inside live responses.",
    order: 3,
    radial: { x: 446, y: 185, path: "M260 185 H446" },
    stacked: { x: 258, y: 345, path: "M170 56 V335 Q170 345 180 345 H258" },
  },
  {
    id: "toll",
    code: "06 · Patent 52/2025",
    label: "Smart Toll & ANPR",
    description: "ESP32 BLE 50 m RSSI radar + YOLOv8s (95.19% peak mAP@50) + EasyOCR validated across 50 vehicles at 80 km/h.",
    order: 4,
    radial: { x: 130, y: 322, path: "M260 185 V252 Q260 262 250 262 H140 Q130 262 130 272 V322" },
    stacked: { x: 82, y: 485, path: "M170 56 V475 Q170 485 160 485 H82" },
  },
  {
    id: "automation",
    code: "02–05 · Systems",
    label: "Q-Commerce & CRM",
    description: "Blinkit/Zepto price radar OS, bonn.in async lead automation, and AI-powered payment reconciliation.",
    order: 5,
    radial: { x: 390, y: 322, path: "M260 185 V252 Q260 262 270 262 H380 Q390 262 390 272 V322" },
    stacked: { x: 258, y: 485, path: "M170 56 V475 Q170 485 180 485 H258" },
  },
];

const CORE_DESCRIPTION =
  "Architecting self-hosted enterprise LLMs, 24/7 Multi-Agent Voice AI routers, computer vision pipelines, and patented edge IoT hardware.";

const JUNCTIONS = {
  radial: [
    [260, 108],
    [260, 262],
  ],
  stacked: [
    [170, 205],
    [170, 345],
    [170, 485],
  ],
} as const;

const pct = (value: number, total: number) => `${((value / total) * 100).toFixed(3)}%`;

export function HeroSchematic() {
  const [hovered, setHovered] = useState<NodeId | null>(null);
  const [pinned, setPinned] = useState<NodeId | null>(null);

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
      : { code: "Architect / Mohit Dutta", label: "AI Systems & Patent Portfolio", description: CORE_DESCRIPTION };

  const renderLayer = (layout: "radial" | "stacked") => (
    <svg
      className={cn(styles.svg, styles[layout])}
      viewBox={layout === "radial" ? "0 0 520 370" : "0 0 340 550"}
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
      className={styles.root}
      data-active={active ?? undefined}
      aria-labelledby="schematic-caption"
    >
      <div className="corner-marks bg-raised/65 p-3 sm:p-4">
        <div className="flex items-baseline justify-between gap-4 pb-1.5">
          <p id="schematic-caption" className="label-mono text-fg-2">
            Fig. 1 — Mohit Dutta · Systems Architecture
          </p>
          <p className="meta-mono hidden items-center gap-1.5 text-accent xs:inline-flex">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            Live Flow
          </p>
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
            <div className={styles.avatarWrap}>
              <Image
                src={heroPortrait}
                alt="Portrait of Mohit Dutta"
                loading="eager"
                sizes="88px"
                className={styles.avatarImg}
              />
            </div>
            <div className="min-w-0 text-center">
              <span className={styles.coreTag}>AI Architect</span>
              <span className={styles.coreLabel}>Mohit Dutta</span>
            </div>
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
                  "--ry": pct(node.radial.y, 370),
                  "--sx": pct(node.stacked.x, 340),
                  "--sy": pct(node.stacked.y, 550),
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

        {/* Compact readout (screen readers get each node's description directly) */}
        <div className={cn(styles.readout, "mt-2 border-t border-line pt-2")} aria-hidden>
          <div key={readout.label} className={styles.readoutBody}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="label-mono text-accent">{readout.code}</p>
              <p className="font-display text-[0.875rem] font-semibold tracking-[-0.015em] text-fg">
                {readout.label}
              </p>
            </div>
            <p className="mt-1 text-[0.8125rem] leading-snug text-fg-2">{readout.description}</p>
          </div>
        </div>
      </div>

      <figcaption className="meta-mono mt-1.5 text-fg-3">
        Click or hover any node to inspect the live project module.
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
