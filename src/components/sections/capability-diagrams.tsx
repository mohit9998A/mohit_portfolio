import type { CSSProperties, ReactNode } from "react";
import type { Capability } from "@/content/profile";

/* Small technical drawings in the site's schematic language.
   Connectors carry class "draw" so they are drawn in when the figure is revealed. */

type BoxProps = { x: number; y: number; w: number; h: number; label: string; accent?: boolean; dashed?: boolean };

function Box({ x, y, w, h, label, accent, dashed }: BoxProps) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={1.5}
        fill={accent ? "var(--accent-wash)" : "var(--raised)"}
        stroke={accent ? "var(--accent)" : "var(--line-strong)"}
        strokeDasharray={dashed ? "3 3" : undefined}
      />
      <text x={x + w / 2} y={y + h / 2 + 3.4} textAnchor="middle" fontSize="9.5" fill={accent ? "var(--fg)" : "var(--fg-2)"}>
        {label}
      </text>
    </g>
  );
}

function Wire({ d, n = 0, arrow = true, marker }: { d: string; n?: number; arrow?: boolean; marker: string }) {
  return (
    <path
      className="draw"
      d={d}
      pathLength={1}
      fill="none"
      stroke="var(--fg-3)"
      strokeWidth={1.1}
      markerEnd={arrow ? `url(#${marker})` : undefined}
      style={{ "--n": n } as CSSProperties}
    />
  );
}

function Junction({ x, y }: { x: number; y: number }) {
  return <rect x={x - 2.5} y={y - 2.5} width={5} height={5} fill="var(--fg)" />;
}

function Label({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize="8.5" fill="var(--fg-3)">
      {children}
    </text>
  );
}

function Frame({ children, title, marker }: { children: ReactNode; title: string; marker: string }) {
  return (
    <svg viewBox="0 0 320 136" className="h-auto w-full overflow-visible" role="img" aria-label={title}>
      <defs>
        <marker id={marker} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1 L7 4 L1 7" fill="none" stroke="var(--fg-3)" strokeWidth="1.2" />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

function Agentic() {
  return (
    <Frame marker="cap-arrow-agentic" title="Diagram: a model plans, an agent acts through tools and MCP, and observations return to the model; embeddings supply retrieved context.">
      <Box x={8} y={6} w={84} h={24} label="RAG context" dashed />
      <Wire marker="cap-arrow-agentic" d="M50 30 V50" n={0} />
      <Box x={8} y={52} w={84} h={36} label="LLM" accent />
      <Wire marker="cap-arrow-agentic" d="M92 70 H124" n={1} />
      <Label x={108} y={63}>plan</Label>
      <Box x={126} y={52} w={68} h={36} label="Agent" />
      <Wire marker="cap-arrow-agentic" d="M194 70 H226" n={2} />
      <Label x={210} y={63}>act</Label>
      <Box x={228} y={52} w={84} h={36} label="Tools / MCP" />
      <Wire marker="cap-arrow-agentic" d="M270 88 V122 H50 V90" n={3} />
      <Label x={160} y={117}>observe</Label>
    </Frame>
  );
}

function Integration() {
  return (
    <Frame marker="cap-arrow-integration" title="Diagram: an assistant hub connected to Microsoft Graph API, Power BI, SAP S/4HANA and Darwinbox.">
      <Box x={8} y={8} w={96} h={26} label="Graph API" />
      <Box x={216} y={8} w={96} h={26} label="Power BI" />
      <Box x={8} y={102} w={96} h={26} label="SAP S/4HANA" />
      <Box x={216} y={102} w={96} h={26} label="Darwinbox" />
      <Wire marker="cap-arrow-integration" d="M112 68 H56 V36" n={0} />
      <Wire marker="cap-arrow-integration" d="M56 68 V100" n={1} />
      <Wire marker="cap-arrow-integration" d="M208 68 H264 V36" n={2} />
      <Wire marker="cap-arrow-integration" d="M264 68 V100" n={3} />
      <Junction x={56} y={68} />
      <Junction x={264} y={68} />
      <Box x={112} y={52} w={96} h={32} label="AI assistant" accent />
    </Frame>
  );
}

function Automation() {
  return (
    <Frame marker="cap-arrow-automation" title="Diagram: a business event triggers an n8n workflow that fans out to email, WhatsApp and a scheduled report.">
      <Box x={6} y={54} w={60} h={28} label="Event" dashed />
      <Wire marker="cap-arrow-automation" d="M66 68 H90" n={0} />
      <Box x={92} y={52} w={92} h={32} label="n8n workflow" accent />
      <Wire marker="cap-arrow-automation" d="M184 68 H206" n={1} arrow={false} />
      <Wire marker="cap-arrow-automation" d="M206 68 V24 H224" n={2} />
      <Wire marker="cap-arrow-automation" d="M206 68 H224" n={3} />
      <Wire marker="cap-arrow-automation" d="M206 68 V112 H224" n={4} />
      <Junction x={206} y={68} />
      <Box x={226} y={12} w={88} h={24} label="Email" />
      <Box x={226} y={56} w={88} h={24} label="WhatsApp" />
      <Box x={226} y={100} w={88} h={24} label="Report" />
    </Frame>
  );
}

function Vision() {
  return (
    <Frame
      marker="cap-arrow-vision"
      title="Diagram: camera frames run through YOLOv8s and EasyOCR while ESP32 BLE signals pass through a 50 m RSSI radar filter on a Raspberry Pi to cross-verify vehicles."
    >
      <Box x={8} y={12} w={94} h={28} label="Cam / YOLOv8s" />
      <Box x={8} y={96} w={94} h={28} label="ESP32 BLE 50m" />
      <Wire marker="cap-arrow-vision" d="M102 26 H128 V54" n={0} arrow={false} />
      <Wire marker="cap-arrow-vision" d="M102 110 H128 V82" n={1} arrow={false} />
      <Junction x={128} y={68} />
      <Wire marker="cap-arrow-vision" d="M128 68 H144" n={2} />
      <Box x={146} y={50} w={84} h={36} label="Pi RSSI Brain" accent />
      <Wire marker="cap-arrow-vision" d="M230 68 H250" n={3} />
      <Box x={252} y={50} w={62} h={36} label="ANPR" />
      <Label x={198} y={108}>IoU · pHash · EasyOCR</Label>
    </Frame>
  );
}

function Backend() {
  return (
    <Frame
      marker="cap-arrow-backend"
      title="Diagram: React and Next.js interfaces call Node.js Express or FastAPI services backed by MongoDB 2dsphere geospatial queries."
    >
      <Box x={8} y={50} w={84} h={36} label="React / Next" />
      <Wire marker="cap-arrow-backend" d="M92 68 H118" n={0} />
      <Box x={120} y={50} w={88} h={36} label="Express / API" accent />
      <Wire marker="cap-arrow-backend" d="M208 68 H234" n={1} />
      <Box x={236} y={50} w={78} h={36} label="Mongo / Geo" />
      <Label x={164} y={28}>5-step engine · OpenAPI</Label>
      <Label x={275} y={108}>20 km Haversine</Label>
    </Frame>
  );
}

function Infrastructure() {
  return (
    <Frame marker="cap-arrow-infrastructure" title="Diagram: an Azure VM running Ubuntu hosts Docker containers with a FastAPI service calling an Ollama-served GGUF model on GPU inference.">
      <rect x={6} y={4} width={308} height={128} rx={1.5} fill="none" stroke="var(--line-strong)" />
      <text x={16} y={19} fontSize="8.5" fill="var(--fg-3)">Azure VM / Ubuntu</text>
      <rect x={16} y={26} width={288} height={62} rx={1.5} fill="none" stroke="var(--fg-3)" strokeDasharray="3 3" />
      <text x={26} y={40} fontSize="8.5" fill="var(--fg-3)">Docker</text>
      <Box x={28} y={50} w={92} h={26} label="FastAPI" />
      <Wire marker="cap-arrow-infrastructure" d="M120 63 H150" n={0} />
      <Box x={152} y={50} w={140} h={26} label="Ollama / GGUF model" accent />
      <rect x={16} y={98} width={288} height={24} rx={1.5} fill="var(--sunken)" stroke="var(--line-strong)" />
      <text x={26} y={113} fontSize="9" fill="var(--fg-2)">GPU inference</text>
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={146 + i * 11} y={105} width={7} height={10} fill="var(--fg-3)" opacity={0.55} />
      ))}
    </Frame>
  );
}

export function CapabilityDiagram({ kind }: { kind: Capability["diagram"] }) {
  switch (kind) {
    case "agentic":
      return <Agentic />;
    case "vision":
      return <Vision />;
    case "integration":
      return <Integration />;
    case "automation":
      return <Automation />;
    case "backend":
      return <Backend />;
    case "infrastructure":
      return <Infrastructure />;
  }
}
