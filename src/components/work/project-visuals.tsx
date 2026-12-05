"use client";

import { Expand } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { type CSSProperties, type ReactNode, useState } from "react";

import anprPredictionsImg from "@/assets/anpr-yolov8-predictions.jpg";
import bonnVoiceAgentImg from "@/assets/bonn-voice-agent-router.png";
import bonnAiDevImg from "@/assets/linkedin-bonn-ai-dev.jpg";
import bonnAiGpuImg from "@/assets/linkedin-bonn-ai-gpu.jpg";
import patentRecordImg from "@/assets/patent-inpass-52-2025.jpg";
import { MediaPreviewModal, type MediaPreviewPayload } from "@/components/ui/media-preview-modal";

type BoxSpec = {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: boolean;
  dashed?: boolean;
};

function SvgBox({ x, y, w, h, label, sub, accent, dashed }: BoxSpec) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2}
        fill={accent ? "var(--accent-wash)" : "var(--raised)"}
        stroke={accent ? "var(--accent)" : "var(--line-strong)"}
        strokeWidth={accent ? 1.3 : 1}
        strokeDasharray={dashed ? "3 3" : undefined}
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 2 : y + h / 2 + 3.5}
        textAnchor="middle"
        fontSize="9.5"
        fontWeight={accent ? 600 : 500}
        fill={accent ? "var(--accent)" : "var(--fg)"}
      >
        {label}
      </text>
      {sub ? (
        <text x={x + w / 2} y={y + h / 2 + 10} textAnchor="middle" fontSize="7.8" fill="var(--fg-3)">
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function SvgWire({
  d,
  markerId,
  n = 0,
  accent,
  arrow = true,
}: {
  d: string;
  markerId: string;
  n?: number;
  accent?: boolean;
  arrow?: boolean;
}) {
  return (
    <path
      className="draw"
      d={d}
      pathLength={1}
      fill="none"
      stroke={accent ? "var(--accent)" : "var(--fg-3)"}
      strokeWidth={accent ? 1.4 : 1.1}
      markerEnd={arrow ? `url(#${markerId})` : undefined}
      style={{ "--n": n } as CSSProperties}
    />
  );
}

function SvgFrame({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox="0 0 460 112" className="h-auto w-full overflow-visible" role="img" aria-label={title}>
      <defs>
        <marker
          id={id}
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M1 1 L7 4 L1 7" fill="none" stroke="var(--accent)" strokeWidth="1.3" />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

function renderBlueprint(studyId: string) {
  switch (studyId) {
    case "bonn-ai":
      return (
        <SvgFrame id="pv-01" title="Bonn AI hub routing self-hosted LLM to Voice, Power BI, SAP MCP and Microsoft 365">
          <SvgBox x={6} y={34} w={84} h={44} label="400+ Staff" sub="Voice & WhatsApp" />
          <SvgWire d="M90 56 H134" markerId="pv-01" accent n={0} />
          <SvgBox x={136} y={24} w={118} h={64} label="Bonn AI Core" sub="Self-Hosted LLM" accent />
          <SvgWire d="M254 40 H304 V18 H332" markerId="pv-01" accent n={1} />
          <SvgWire d="M254 56 H332" markerId="pv-01" accent n={2} />
          <SvgWire d="M254 72 H304 V94 H332" markerId="pv-01" n={3} />
          <SvgBox x={334} y={4} w={120} h={28} label="Power BI ×4 · DAX" />
          <SvgBox x={334} y={42} w={120} h={28} label="SAP · Darwinbox MCP" />
          <SvgBox x={334} y={80} w={120} h={28} label="M365 + n8n Ops" dashed />
        </SvgFrame>
      );

    case "bonn-commerce-intelligence":
      return (
        <SvgFrame id="pv-02" title="Q-Commerce price and dark-store crawler feeding FastAPI analytics and AI suggestions">
          <SvgBox x={6} y={6} w={106} h={28} label="Blinkit Crawler" />
          <SvgBox x={6} y={42} w={106} h={28} label="Zepto Pincode" />
          <SvgBox x={6} y={78} w={106} h={28} label="Swiggy Instamart" />
          <SvgWire d="M112 20 H148 V56 H174" markerId="pv-02" n={0} />
          <SvgWire d="M112 56 H174" markerId="pv-02" accent n={1} />
          <SvgWire d="M112 92 H148 V56 H174" markerId="pv-02" n={2} />
          <SvgBox x={176} y={24} w={124} h={64} label="FastAPI + SQL" sub="Dark-Store Matrix" accent />
          <SvgWire d="M300 42 H338" markerId="pv-02" accent n={3} />
          <SvgWire d="M300 72 H338" markerId="pv-02" n={4} />
          <SvgBox x={340} y={22} w={114} h={30} label="Rank & Price Index" />
          <SvgBox x={340} y={62} w={114} h={30} label="AI Promo Alerts" dashed />
        </SvgFrame>
      );

    case "ecommerce-automation":
      return (
        <SvgFrame id="pv-03" title="Cart and WhatsApp events classified by LangChain with 30m, 1h and 3h personalized recovery">
          <SvgBox x={6} y={26} w={104} h={60} label="Cart & WhatsApp" sub="Shopify Events" />
          <SvgWire d="M110 56 H148" markerId="pv-03" accent n={0} />
          <SvgBox x={150} y={26} w={118} h={60} label="LangChain RAG" sub="Intent & Segment" accent />
          <SvgWire d="M268 56 H308" markerId="pv-03" accent n={1} arrow={false} />
          <SvgWire d="M308 56 V20 H332" markerId="pv-03" accent n={2} />
          <SvgWire d="M308 56 H332" markerId="pv-03" n={3} />
          <SvgWire d="M308 56 V92 H332" markerId="pv-03" n={4} />
          <SvgBox x={334} y={6} w={120} h={28} label="+30 min Nudge" accent />
          <SvgBox x={334} y={42} w={120} h={28} label="+1 hr Personalized" />
          <SvgBox x={334} y={78} w={120} h={28} label="+3 hr Recovery" dashed />
        </SvgFrame>
      );

    case "bonn-lead-automation":
      return (
        <SvgFrame id="pv-04" title="bonn.in form dispatch to async email, WhatsApp triggers, dept filter and 10 AM / 2 PM Excel reports">
          <SvgBox x={6} y={32} w={92} h={48} label="bonn.in Form" sub="Web Enquiry" />
          <SvgWire d="M98 56 H138" markerId="pv-04" accent n={0} />
          <SvgBox x={140} y={32} w={118} h={48} label="Async Router" sub="Filter & Dispatch" accent />
          <SvgWire d="M258 42 H298 V18 H326" markerId="pv-04" accent n={1} />
          <SvgWire d="M258 56 H326" markerId="pv-04" accent n={2} />
          <SvgWire d="M258 70 H298 V94 H326" markerId="pv-04" n={3} />
          <SvgBox x={328} y={4} w={126} h={28} label="Client Email + WA" />
          <SvgBox x={328} y={42} w={126} h={28} label="Dept Mail Routing" />
          <SvgBox x={328} y={80} w={126} h={28} label="10:00 & 14:00 XLS" accent />
        </SvgFrame>
      );

    case "reconciliation-agent":
      return (
        <SvgFrame id="pv-05" title="Three-way reconciliation matching orders, couriers, Razorpay and bank credits">
          <SvgBox x={6} y={12} w={104} h={36} label="Order & Courier" sub="Billed vs Rate" />
          <SvgBox x={6} y={64} w={104} h={36} label="Razorpay & Bank" sub="Settlement Match" />
          <SvgWire d="M110 30 H148 V56 H174" markerId="pv-05" accent n={0} />
          <SvgWire d="M110 82 H148 V56 H174" markerId="pv-05" accent n={1} />
          <SvgBox x={176} y={24} w={124} h={64} label="AI Match Engine" sub="3-Way Audit" accent />
          <SvgWire d="M300 40 H340" markerId="pv-05" n={2} />
          <SvgWire d="M300 72 H340" markerId="pv-05" accent n={3} />
          <SvgBox x={342} y={22} w={112} h={30} label="Matched Settled" />
          <SvgBox x={342} y={62} w={112} h={30} label="Dispute / Mismatch" dashed />
        </SvgFrame>
      );

    case "smart-toll-anpr":
      return (
        <SvgFrame id="pv-06" title="ESP32 BLE 50m RSSI radar and YOLOv8s ANPR verification feeding Express 5 toll engine">
          <SvgBox x={6} y={14} w={110} h={34} label="ESP32 BLE Beacon" sub="50 m RSSI Gate" />
          <SvgBox x={6} y={64} w={110} h={34} label="YOLOv8s + EasyOCR" sub="95.19% mAP@50" />
          <SvgWire d="M116 31 H150 V56 H172" markerId="pv-06" accent n={0} />
          <SvgWire d="M116 81 H150 V56 H172" markerId="pv-06" accent n={1} />
          <SvgBox x={174} y={24} w={126} h={64} label="RPi + Express 5" sub="20 km GeoJSON Exempt" accent />
          <SvgWire d="M300 40 H336" markerId="pv-06" accent n={2} />
          <SvgWire d="M300 72 H336" markerId="pv-06" n={3} />
          <SvgBox x={338} y={22} w={116} h={30} label="Auto Toll / ₹0 Pass" />
          <SvgBox x={338} y={62} w={116} h={30} label="E-Challan · Admin" dashed />
        </SvgFrame>
      );

    case "bonn-voice-router":
    default:
      return (
        <SvgFrame id="pv-07" title="Bonn Main Router AI Receptionist dispatching 6 specialist agents and 6 brand RAG bases with CRM sync">
          <SvgBox x={6} y={26} w={92} h={60} label="300+ Calls/Day" sub="7 Concurrent 24/7" />
          <SvgWire d="M98 56 H134" markerId="pv-07" accent n={0} />
          <SvgBox x={136} y={22} w={124} h={68} label="Main AI Router" sub="6 Dept Voice Agents" accent />
          <SvgWire d="M260 40 H298 V20 H322" markerId="pv-07" accent n={1} />
          <SvgWire d="M260 56 H322" markerId="pv-07" accent n={2} />
          <SvgWire d="M260 72 H298 V92 H322" markerId="pv-07" accent n={3} />
          <SvgBox x={324} y={6} w={130} h={28} label="6 Brand RAG Bases" />
          <SvgBox x={324} y={42} w={130} h={28} label="Existing CRM Sync" />
          <SvgBox x={324} y={78} w={130} h={28} label="Outbound +30% Ret." accent />
        </SvgFrame>
      );
  }
}

type Thumb = {
  label: string;
  tag: string;
  src: StaticImageData;
  alt: string;
  payload: MediaPreviewPayload;
};

const STUDY_THUMBS: Partial<Record<string, Thumb[]>> = {
  "bonn-ai": [
    {
      label: "Workstation",
      tag: "Local LLM",
      src: bonnAiDevImg,
      alt: "Mohit Dutta testing Bonn AI multi-agent workflows on local dual monitors",
      payload: {
        eyebrow: "Case Study 01 · Bonn AI Workstation",
        title: "Self-Hosted Bonn AI Engineering & RTX GPU Rig",
        slides: [
          {
            kind: "image",
            label: "Engineering Session",
            src: bonnAiDevImg,
            alt: "Mohit Dutta running local Bonn AI agent prompts on dual screens",
            caption: "Testing Bonn AI local open-weight models and receptionist prompts.",
          },
          {
            kind: "image",
            label: "RTX GPU Node",
            src: bonnAiGpuImg,
            alt: "On-premise GeForce RTX GPU hosting private enterprise inference",
            caption: "Private RTX GPU inference hardware at Bonn Nutrients.",
          },
        ],
      },
    },
  ],
  "smart-toll-anpr": [
    {
      label: "YOLOv8s Plates",
      tag: "95.19% mAP",
      src: anprPredictionsImg,
      alt: "YOLOv8s license plate detection validation predictions with bounding boxes",
      payload: {
        eyebrow: "Case Study 06 · YOLOv8s ANPR & Patent Proof",
        title: "ANPR Validation Detections & Patent 52/2025",
        slides: [
          {
            kind: "image",
            label: "YOLOv8s Detections",
            src: anprPredictionsImg,
            alt: "YOLOv8s license plate detection validation batch predictions",
            caption: "Validation batch predictions from val_batch0_pred.jpg (95.19% peak mAP@50).",
          },
          {
            kind: "image",
            label: "Indian Patent 52/2025",
            src: patentRecordImg,
            alt: "Official inPASS Indian Patent record 52/2025 for Application 202511110608",
            caption: "Official inPASS Indian Patent record: Publication 52/2025 · App. 202511110608.",
          },
        ],
      },
    },
    {
      label: "Patent 52/2025",
      tag: "inPASS",
      src: patentRecordImg,
      alt: "Official Indian Patent Office publication record 52/2025",
      payload: {
        eyebrow: "Case Study 06 · Official Patent Record",
        title: "Indian Patent Publication 52/2025 (App. 202511110608)",
        slides: [
          {
            kind: "image",
            label: "Indian Patent 52/2025",
            src: patentRecordImg,
            alt: "Official inPASS Indian Patent record 52/2025 for Application 202511110608",
            caption: "Official Indian Patent Office (inPASS) publication record 52/2025.",
          },
          {
            kind: "image",
            label: "YOLOv8s Detections",
            src: anprPredictionsImg,
            alt: "YOLOv8s license plate detection validation batch predictions",
            caption: "YOLOv8s ANPR plate detector output across test frames.",
          },
        ],
      },
    },
  ],
  "bonn-voice-router": [
    {
      label: "Router Graph",
      tag: "voiceagent.png",
      src: bonnVoiceAgentImg,
      alt: "Bonn Main Router multi-agent Voice AI workflow diagram",
      payload: {
        eyebrow: "Case Study 07 · Multi-Agent Voice Workflow",
        title: "Bonn Main Router — Workflow Graph (voiceagent.png)",
        slides: [
          {
            kind: "image",
            label: "Workflow Graph",
            src: bonnVoiceAgentImg,
            alt: "Bonn Main Router multi-agent Voice AI workflow diagram",
            caption: "Production multi-agent receptionist router & 6 specialist agents across Bonn Group.",
          },
        ],
      },
    },
  ],
};

export function ProjectVisual({
  studyId,
  studyNumber,
}: {
  studyId: string;
  studyNumber: string;
}) {
  const [modalItem, setModalItem] = useState<MediaPreviewPayload | null>(null);
  const thumbs = STUDY_THUMBS[studyId] ?? [];

  return (
    <div
      data-reveal="fade"
      className="mt-6 border border-line-strong bg-sunken/75 p-3.5 sm:p-4"
    >
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <p className="label-mono text-fg-3">System Blueprint · {studyNumber}</p>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-accent">
          <span aria-hidden className="size-1.5 bg-accent" />
          Architecture Schematic
        </span>
      </div>

      <div
        className={
          thumbs.length === 1
            ? "grid gap-3.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
            : "grid gap-3.5"
        }
      >
        <div className="min-w-0">{renderBlueprint(studyId)}</div>

        {thumbs.length > 0 ? (
          <div className="flex flex-wrap gap-2 sm:flex-nowrap">
            {thumbs.map((thumb) => (
              <button
                key={thumb.label}
                type="button"
                onClick={() => setModalItem(thumb.payload)}
                aria-label={`Inspect ${thumb.label} image`}
                className="group flex items-center gap-2.5 border border-line-strong bg-raised p-1.5 pr-2.5 text-left transition-colors hover:border-accent"
              >
                <div className="relative h-14 w-16 shrink-0 overflow-hidden border border-line bg-white">
                  <Image
                    src={thumb.src}
                    alt={thumb.alt}
                    placeholder="blur"
                    sizes="80px"
                    className="block h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <p className="label-mono text-accent">{thumb.tag}</p>
                  <p className="mt-0.5 text-[0.75rem] font-medium leading-tight text-fg">{thumb.label}</p>
                  <span className="meta-mono mt-1 inline-flex items-center gap-1 text-fg-3 group-hover:text-accent">
                    <Expand aria-hidden className="size-2.5" />
                    Preview
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <MediaPreviewModal item={modalItem} onClose={() => setModalItem(null)} />
    </div>
  );
}
