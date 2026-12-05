"use client";

import { AlertTriangle, Check, Expand, ShieldAlert } from "lucide-react";
import Image from "next/image";
import { type KeyboardEvent, type PointerEvent, useId, useRef, useState } from "react";
import anprPredictionsImg from "@/assets/anpr-yolov8-predictions.jpg";
import anprResultsImg from "@/assets/anpr-yolov8-results.png";
import patentRecordImg from "@/assets/patent-inpass-52-2025.jpg";
import { CopyButton } from "@/components/ui/copy-button";
import { TextLink } from "@/components/ui/links";
import { MediaPreviewModal, type MediaPreviewPayload } from "@/components/ui/media-preview-modal";
import { patent } from "@/content/profile";
import { cn } from "@/lib/cn";
import styles from "./smart-toll-system.module.css";

type TabId = "architecture" | "engine" | "vision" | "patent";

const TABS: { id: TabId; code: string; label: string; summary: string }[] = [
  {
    id: "architecture",
    code: "01",
    label: "Edge & Radar Architecture",
    summary: "Dual-layer ESP32 BLE 50 m RSSI radar + YOLOv8s ANPR verification",
  },
  {
    id: "engine",
    code: "02",
    label: "5-Step Decision Engine",
    summary: "Sequential POST /api/toll/process logic from tollController.js",
  },
  {
    id: "vision",
    code: "03",
    label: "YOLOv8s & PlateTracker",
    summary: "Verified 140-epoch training curve (results.csv) and archived run outputs",
  },
  {
    id: "patent",
    code: "04",
    label: "Indian Patent Record",
    summary: "Official inPASS filing & publication details (52/2025)",
  },
];

/* ── Tab 1: Edge & Cloud Architecture ─────────────────────────────── */

type StageId = "vehicle" | "edge" | "cloud" | "operator";

const STAGES: {
  id: StageId;
  code: string;
  title: string;
  tag: string;
  metrics: string;
  detail: string;
  specs: string[];
}[] = [
  {
    id: "vehicle",
    code: "Stg 1 / Vehicle",
    title: "ESP32 BLE Beacon",
    tag: "Up to 80 km/h",
    metrics: "tagId broadcast · HSRP plate",
    detail:
      "Each vehicle carries an active ESP32 Bluetooth Low Energy node continuously advertising its unique tagId while approaching the toll corridor at highway speeds.",
    specs: ["Active BLE tagId", "Works through tinted glass", "Zero lane stopping"],
  },
  {
    id: "edge",
    code: "Stg 2 / Plaza Edge",
    title: "Raspberry Pi Brain",
    tag: "50 m RSSI Radar",
    metrics: "2× ESP32 Rx · YOLOv8s + EasyOCR",
    detail:
      "Two prototype ESP32 receivers stream BLE advertisements to a Raspberry Pi running custom RSSI signal-strength radar filtering to lock only onto vehicles inside the 50 m zone, paired with YOLOv8s + EasyOCR + PlateTracker.",
    specs: ["50 m RSSI gate", "50 cars @ 80 km/h trial", "IoU + 8×8 pHash dedup"],
  },
  {
    id: "cloud",
    code: "Stg 3 / Cloud API",
    title: "Express 5 Engine",
    tag: "5-Step Logic",
    metrics: "POST /api/toll/process · MongoDB",
    detail:
      "Node.js + Express 5 evaluates registration, tag status, 20 km Haversine hometown exemption on GeoJSON 2dsphere coordinates, and wallet balance before settling or issuing an E-Challan.",
    specs: ["≤ 20 km Haversine exempt", "Mongoose 2dsphere index", "ReDoc OpenAPI specs"],
  },
  {
    id: "operator",
    code: "Stg 4 / Ops & Audit",
    title: "React 19 Console",
    tag: "Admin + Streamlit",
    metrics: "Booths · Tags · Disputes · CSV",
    detail:
      "Operators inspect live transactions, assign or deactivate ESP32 tags, provision toll booths, resolve DUPLICATE_CHARGE / NOT_PRESENT disputes, and audit cropped ANPR plates via Streamlit.",
    specs: ["TanStack React Query", "Dispute resolution queue", "Cropped plate CSV/JSON"],
  },
];

const COMPARISON_ROWS = [
  {
    aspect: "Vehicle sensing",
    rfid: "Passive RFID sticker (line-of-sight, sensitive to windshield tint & glare)",
    ours: "Active ESP32 BLE beacon + dual gantry ESP32 receivers",
  },
  {
    aspect: "Zone precision",
    rfid: "Fixed short-range reader cone; prone to adjacent-lane bleed",
    ours: "Raspberry Pi RSSI radar locks exclusively within 50 m capture zone",
  },
  {
    aspect: "Throughput speed",
    rfid: "Requires deceleration and boom-barrier queues",
    ours: "Free-flow capture verified at up to 80 km/h across 50 test vehicles",
  },
  {
    aspect: "Visual audit",
    rfid: "Separate CCTV review when disputes occur",
    ours: "Synchronized YOLOv8s (95.19% mAP@50) + EasyOCR + PlateTracker verification",
  },
  {
    aspect: "Exemptions & enforcement",
    rfid: "Manual helpline exemptions and delayed challan reconciliation",
    ours: "Automatic 20 km Haversine hometown exemption + instant E-Challan generation",
  },
];

function ArchitectureView({ baseId }: { baseId: string }) {
  const [stageId, setStageId] = useState<StageId>("edge");
  const activeStage = STAGES.find((s) => s.id === stageId)!;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="label-mono text-fg-3">Interactive pipeline — select a stage to inspect</p>
        <p className="meta-mono text-fg-3">Field tested: 50 vehicles @ 80 km/h</p>
      </div>

      <div className={styles.pipeline}>
        {STAGES.map((stage, idx) => {
          const selected = stage.id === stageId;
          return (
            <div key={stage.id} className="contents">
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setStageId(stage.id)}
                className={cn(
                  "flex min-h-[5.5rem] w-full flex-col justify-between border px-3.5 py-3 text-left transition-colors duration-150",
                  selected ? "border-accent bg-accent-wash" : "border-line-strong bg-raised hover:border-fg-3",
                )}
              >
                <div className="flex w-full flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <span className={cn("label-mono", selected ? "text-accent" : "text-fg-3")}>{stage.code}</span>
                  <span className="meta-mono text-fg-3">{stage.tag}</span>
                </div>
                <div className="mt-2">
                  <p className="font-display text-[0.95rem] font-semibold leading-tight text-fg">{stage.title}</p>
                  <p className="meta-mono mt-1 text-fg-2">{stage.metrics}</p>
                </div>
              </button>
              {idx < STAGES.length - 1 ? (
                <div aria-hidden className={styles.connector}>
                  <span className="h-px w-full bg-line-strong" />
                  <span className="absolute right-0 size-1.5 rotate-45 border-r border-t border-line-strong" />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="border border-line bg-sunken/70 p-4 sm:p-5" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <div>
            <p className="label-mono text-accent">{activeStage.code}</p>
            <p className="mt-1 font-display text-[1.125rem] font-semibold tracking-[-0.015em] text-fg">
              {activeStage.title}
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {activeStage.specs.map((spec) => (
              <li key={spec} className="meta-mono border border-line-strong bg-raised px-2.5 py-1 text-fg-2">
                {spec}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-3 max-w-[70ch] text-small text-fg-2">{activeStage.detail}</p>
      </div>

      <div className="border-t border-line pt-5">
        <p id={`${baseId}-cmp-caption`} className="label-mono mb-3 text-fg-3">
          Legacy Passive RFID (FASTag) vs. Patented ESP32 BLE + ANPR
        </p>
        <div
          tabIndex={0}
          role="region"
          aria-labelledby={`${baseId}-cmp-caption`}
          className={styles.tableWrap}
        >
          <table className={styles.rTable}>
            <caption className="sr-only">Comparison between legacy passive RFID tolling and ESP32 BLE plus ANPR</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="label-mono py-2 pr-4 font-medium text-fg-3">
                  Dimension
                </th>
                <th scope="col" className="label-mono py-2 pr-4 font-medium text-fg-3">
                  Legacy Passive RFID
                </th>
                <th scope="col" className="label-mono py-2 font-medium text-accent">
                  Patented ESP32 BLE + ANPR
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.aspect} className="border-b border-line/70 last:border-b-0">
                  <th scope="row" className="py-2.5 pr-4 text-small font-medium text-fg">
                    {row.aspect}
                  </th>
                  <td data-label="Legacy Passive RFID" className="py-2.5 pr-4 text-small text-fg-2">
                    {row.rfid}
                  </td>
                  <td data-label="Patented ESP32 BLE + ANPR" className="py-2.5 text-small text-fg">
                    {row.ours}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── Tab 2: 5-Step Toll Decision Engine Simulator ─────────────────── */

type StepOutcome = "pass" | "halt-exempt" | "halt-challan" | "skip";

type CrossingPreset = {
  id: string;
  plate: string;
  tagId: string;
  speedKmh: number;
  distanceKm: number | null;
  balance: number | null;
  tariff: number;
  tagActive: boolean | null;
  registered: boolean;
  httpCode: number;
  apiStatus: "SUCCESS" | "E_CHALLAN";
  code: "paid" | "hometown_exempt" | "insufficient_balance" | "tag_inactive" | "vehicle_not_registered";
  challanGenerated: boolean;
  stoppedAtStep: number;
  summary: string;
};

const PRESETS: CrossingPreset[] = [
  {
    id: "paid",
    plate: "PB65AX4821",
    tagId: "ESP32-BLE-9042",
    speedKmh: 78,
    distanceKm: 38.4,
    balance: 420,
    tariff: 85,
    tagActive: true,
    registered: true,
    httpCode: 200,
    apiStatus: "SUCCESS",
    code: "paid",
    challanGenerated: false,
    stoppedAtStep: 5,
    summary: "All 5 checks pass; ₹85 deducted from VehicleIot wallet (₹335 remaining) and trip logged.",
  },
  {
    id: "exempt",
    plate: "CH01CD7719",
    tagId: "ESP32-BLE-3108",
    speedKmh: 72,
    distanceKm: 11.2,
    balance: 190,
    tariff: 85,
    tagActive: true,
    registered: true,
    httpCode: 200,
    apiStatus: "SUCCESS",
    code: "hometown_exempt",
    challanGenerated: false,
    stoppedAtStep: 3,
    summary: "Haversine distance between homeTown and booth coordinates is 11.2 km (≤ 20 km) — ₹0 exempt.",
  },
  {
    id: "balance",
    plate: "DL8CAF2094",
    tagId: "ESP32-BLE-5519",
    speedKmh: 80,
    distanceKm: 64.0,
    balance: 40,
    tariff: 85,
    tagActive: true,
    registered: true,
    httpCode: 402,
    apiStatus: "E_CHALLAN",
    code: "insufficient_balance",
    challanGenerated: true,
    stoppedAtStep: 4,
    summary: "Wallet balance (₹40) is below booth tariff (₹85); toll deduction blocked and E-Challan created.",
  },
  {
    id: "inactive",
    plate: "HR26DK1105",
    tagId: "ESP32-BLE-7720",
    speedKmh: 75,
    distanceKm: 29.5,
    balance: 300,
    tariff: 85,
    tagActive: false,
    registered: true,
    httpCode: 403,
    apiStatus: "E_CHALLAN",
    code: "tag_inactive",
    challanGenerated: true,
    stoppedAtStep: 2,
    summary: "Linked VehicleIot.active is false; crossing appended to tollHistory and E-Challan generated.",
  },
  {
    id: "unregistered",
    plate: "PB10XY0091",
    tagId: "ESP32-BLE-9999",
    speedKmh: 76,
    distanceKm: null,
    balance: null,
    tariff: 85,
    tagActive: null,
    registered: false,
    httpCode: 404,
    apiStatus: "E_CHALLAN",
    code: "vehicle_not_registered",
    challanGenerated: true,
    stoppedAtStep: 1,
    summary: "tagId is unregistered or unlinked; ANPR plate captured and E-Challan logged with challanGenerated: true.",
  },
];

const DECISION_STEPS = [
  { step: 1, title: "Vehicle & Tag Lookup", rule: "VehicleIot.findOne({ tagId }).populate('ownerVehicle')" },
  { step: 2, title: "Active Tag Gate", rule: "Check iotDevice.active === true" },
  { step: 3, title: "Hometown Exemption", rule: "getDistanceKm(homeTown, booth.location) ≤ 20 km" },
  { step: 4, title: "Wallet Balance Check", rule: "Check iotDevice.balance >= booth.tollAmount" },
  { step: 5, title: "Atomic Deduction & Log", rule: "Deduct tariff, save VehicleIot + Vehicle + Transaction" },
];

function getStepOutcome(preset: CrossingPreset, stepNum: number): StepOutcome {
  if (stepNum < preset.stoppedAtStep) return "pass";
  if (stepNum > preset.stoppedAtStep) return "skip";
  if (preset.apiStatus === "SUCCESS") return stepNum === 3 ? "halt-exempt" : "pass";
  return "halt-challan";
}

function DecisionEngineView() {
  const [selectedId, setSelectedId] = useState<string>("paid");
  const current = PRESETS.find((p) => p.id === selectedId)!;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="label-mono text-fg-3">Illustrative crossing presets — select a vehicle event</p>
        <span className="meta-mono border border-line-strong px-2 py-0.5 text-fg-2">POST /api/toll/process</span>
      </div>

      <div className={styles.presetGrid} role="group" aria-label="Toll crossing presets">
        {PRESETS.map((preset) => {
          const active = preset.id === current.id;
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedId(preset.id)}
              className={cn(
                "flex min-h-[44px] flex-col items-start justify-between border px-3 py-2.5 text-left transition-colors duration-150",
                active ? "border-accent bg-accent-wash" : "border-line-strong bg-raised hover:border-fg-3",
              )}
            >
              <span className="tabular font-mono text-[12px] font-medium text-fg">{preset.plate}</span>
              <span
                className={cn(
                  "meta-mono mt-1",
                  preset.apiStatus === "SUCCESS" ? "text-accent" : "text-amber-soft",
                )}
              >
                {preset.code}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]" aria-live="polite">
        <ol className="space-y-2 border border-line bg-sunken/60 p-4">
          {DECISION_STEPS.map((item) => {
            const outcome = getStepOutcome(current, item.step);
            return (
              <li
                key={item.step}
                className={cn(
                  "grid grid-cols-[1.75rem_1fr_auto] items-center gap-3 border px-3 py-2.5 transition-opacity",
                  outcome === "pass" && "border-line-strong bg-raised",
                  outcome === "halt-exempt" && "border-accent bg-accent-wash",
                  outcome === "halt-challan" && "border-alert-soft/70 bg-alert/10",
                  outcome === "skip" && "border-line/60 bg-transparent opacity-45",
                )}
              >
                <span className="font-mono text-[11px] font-medium text-fg-3">0{item.step}</span>
                <div className="min-w-0">
                  <p className="text-small font-medium text-fg">{item.title}</p>
                  <p className="meta-mono break-words text-fg-3">{item.rule}</p>
                </div>
                <span className="shrink-0">
                  {outcome === "pass" ? (
                    <span className="meta-mono inline-flex items-center gap-1 text-fg-2">
                      <Check aria-hidden className="size-3.5 text-accent" /> Pass
                    </span>
                  ) : outcome === "halt-exempt" ? (
                    <span className="meta-mono inline-flex items-center gap-1 text-accent">
                      <Check aria-hidden className="size-3.5" /> Exempt
                    </span>
                  ) : outcome === "halt-challan" ? (
                    <span className="meta-mono inline-flex items-center gap-1 text-alert-soft">
                      <AlertTriangle aria-hidden className="size-3.5" /> HTTP {current.httpCode}
                    </span>
                  ) : (
                    <span className="meta-mono text-fg-3">—</span>
                  )}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="flex flex-col justify-between border border-line bg-raised p-4 sm:p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <p className="label-mono text-fg-3">Engine Response</p>
              <span
                className={cn(
                  "label-mono inline-flex items-center gap-1.5 border px-2 py-0.5",
                  current.apiStatus === "SUCCESS"
                    ? "border-accent/60 bg-accent-wash text-accent"
                    : "border-alert-soft/60 text-alert-soft",
                )}
              >
                {current.apiStatus === "E_CHALLAN" ? <ShieldAlert aria-hidden className="size-3" /> : null}
                {current.apiStatus} · HTTP {current.httpCode}
              </span>
            </div>

            <dl className="mt-3 divide-y divide-line">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
                <dt className="label-mono text-fg-3">Plate / BLE Tag</dt>
                <dd className="tabular meta-mono text-fg">
                  {current.plate} · {current.tagId}
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
                <dt className="label-mono text-fg-3">Radar / Speed</dt>
                <dd className="tabular meta-mono text-fg">≤ 50 m RSSI · {current.speedKmh} km/h</dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
                <dt className="label-mono text-fg-3">Haversine Dist.</dt>
                <dd className="tabular meta-mono text-fg">
                  {current.distanceKm === null ? "N/A (unlinked)" : `${current.distanceKm} km`}
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
                <dt className="label-mono text-fg-3">Tariff / Challan</dt>
                <dd className="tabular meta-mono text-fg">
                  {current.code === "hometown_exempt" ? "₹0 (Exempt)" : `₹${current.tariff}`} ·{" "}
                  {current.challanGenerated ? "challanGenerated: true" : "settled"}
                </dd>
              </div>
            </dl>
          </div>

          <p className="mt-4 border-t border-line pt-3 font-mono text-[12px] leading-relaxed text-fg-2">
            {current.summary}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Tab 3: YOLOv8s Benchmarks & PlateTracker ─────────────────────── */

// Exact epoch checkpoints from Newtrainedmodel/number_plate_model/results.csv
const EPOCHS = [
  { epoch: 1, precision: 11.63, recall: 53.85, map50: 13.48, map5095: 7.9 },
  { epoch: 15, precision: 81.75, recall: 75.0, map50: 84.42, map5095: 47.25 },
  { epoch: 30, precision: 81.64, recall: 84.62, map50: 88.6, map5095: 59.08 },
  { epoch: 50, precision: 83.58, recall: 90.39, map50: 92.02, map5095: 62.11 },
  { epoch: 70, precision: 86.74, recall: 92.31, map50: 93.29, map5095: 63.62 },
  { epoch: 95, precision: 88.6, recall: 89.71, map50: 95.19, map5095: 66.95 },
  { epoch: 113, precision: 87.47, recall: 94.01, map50: 95.13, map5095: 67.44 },
  { epoch: 124, precision: 85.94, recall: 94.01, map50: 93.91, map5095: 68.1 },
  { epoch: 140, precision: 87.47, recall: 94.0, map50: 94.02, map5095: 67.05 },
];

const SERIES = [
  { key: "map50" as const, label: "mAP@50", color: "#8aa6ff" },
  { key: "recall" as const, label: "Recall", color: "#2fa891" },
  { key: "precision" as const, label: "Precision", color: "#d08a3c" },
];

const ARCHIVED_DETECTIONS = [
  { time: "12:10:25", bbox: "[174, 854, 322, 893]", conf: "0.8399", text: "NA54KKP" },
  { time: "12:10:25", bbox: "[1139, 110, 1216, 131]", conf: "0.8341", text: "QEVJEPA" },
  { time: "12:10:25", bbox: "[906, 872, 1049, 912]", conf: "0.8099", text: "GF67KVT" },
  { time: "12:10:25", bbox: "[1017, 285, 1095, 310]", conf: "0.7765", text: "GYIEXP" },
];

const PLOT = { w: 580, h: 200, left: 38, right: 540, top: 14, bottom: 168 };
const px = (i: number) => PLOT.left + (i * (PLOT.right - PLOT.left)) / (EPOCHS.length - 1);
const py = (pct: number) => PLOT.bottom - (pct / 100) * (PLOT.bottom - PLOT.top);

function VisionBenchmarksView({
  baseId,
  onInspectMedia,
}: {
  baseId: string;
  onInspectMedia: (payload: MediaPreviewPayload) => void;
}) {
  const [hoverIdx, setHoverIdx] = useState<number>(5); // Default to Epoch 95 (peak mAP@50)
  const svgRef = useRef<SVGSVGElement>(null);
  const current = EPOCHS[hoverIdx];

  const onPointerMove = (e: PointerEvent<SVGRectElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * PLOT.w;
    const idx = Math.round(((x - PLOT.left) / (PLOT.right - PLOT.left)) * (EPOCHS.length - 1));
    setHoverIdx(Math.max(0, Math.min(EPOCHS.length - 1, idx)));
  };

  const onKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    setHoverIdx((i) =>
      Math.max(0, Math.min(EPOCHS.length - 1, i + (e.key === "ArrowRight" ? 1 : -1))),
    );
  };

  return (
    <div className="space-y-6">
      <div className={styles.metricGrid}>
        <div className="border border-line bg-raised p-3.5">
          <p className="label-mono text-fg-3">Peak mAP@50</p>
          <p className={cn("tabular mt-1.5 font-display font-semibold text-accent", styles.metricValue)}>95.19%</p>
          <p className="meta-mono mt-1 text-fg-3">Epoch 95 (best.pt)</p>
        </div>
        <div className="border border-line bg-raised p-3.5">
          <p className="label-mono text-fg-3">Final Recall</p>
          <p className={cn("tabular mt-1.5 font-display font-semibold text-fg", styles.metricValue)}>94.00%</p>
          <p className="meta-mono mt-1 text-fg-3">Epoch 140 · 48/52 TP</p>
        </div>
        <div className="border border-line bg-raised p-3.5">
          <p className="label-mono text-fg-3">Peak mAP@50-95</p>
          <p className={cn("tabular mt-1.5 font-display font-semibold text-fg", styles.metricValue)}>68.10%</p>
          <p className="meta-mono mt-1 text-fg-3">Epoch 124 (Tesla T4)</p>
        </div>
        <div className="border border-line bg-raised p-3.5">
          <p className="label-mono text-fg-3">Video Tracker</p>
          <p className={cn("tabular mt-1.5 font-display font-semibold text-fg", styles.metricValue)}>121</p>
          <p className="meta-mono mt-1 text-fg-3">Unique plates from 1,783 frames</p>
        </div>
      </div>

      <div className="border border-line bg-sunken/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="label-mono text-fg-2">YOLOv8s training progression (results.csv · 140 epochs)</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1" aria-label="Chart series">
            {SERIES.map((s) => (
              <li key={s.key} className="meta-mono flex items-center gap-1.5 text-fg-2">
                <span aria-hidden className="h-0.5 w-3.5" style={{ backgroundColor: s.color }} />
                {s.label}
              </li>
            ))}
          </ul>
        </div>

        <svg
          ref={svgRef}
          viewBox={`0 0 ${PLOT.w} ${PLOT.h}`}
          className="mt-3 w-full overflow-visible outline-none"
          role="img"
          tabIndex={0}
          aria-label="YOLOv8s mAP@50, Recall and Precision across 140 epochs, peaking at 95.19% mAP@50 at epoch 95. Use Left and Right arrow keys to inspect checkpoints."
          onKeyDown={onKeyDown}
        >
          {[0, 25, 50, 75, 100].map((v) => {
            const y = py(v);
            return (
              <g key={v}>
                <line x1={PLOT.left} x2={PLOT.right} y1={y} y2={y} stroke="var(--line)" />
                <text x={PLOT.left - 6} y={y + 3} textAnchor="end" fontSize="9.5" fill="var(--fg-3)">
                  {v}%
                </text>
              </g>
            );
          })}

          {SERIES.map((s) => {
            const d = EPOCHS.map((pt, i) => `${i === 0 ? "M" : "L"}${px(i).toFixed(1)} ${py(pt[s.key]).toFixed(1)}`).join(" ");
            return <path key={s.key} d={d} fill="none" stroke={s.color} strokeWidth={2} />;
          })}

          <line x1={px(hoverIdx)} x2={px(hoverIdx)} y1={PLOT.top} y2={PLOT.bottom} stroke="var(--fg-3)" strokeDasharray="3 3" />

          {SERIES.map((s) => (
            <circle
              key={s.key}
              cx={px(hoverIdx)}
              cy={py(current[s.key])}
              r={3.5}
              fill={s.color}
              stroke="#121518"
              strokeWidth={1.5}
            />
          ))}

          {EPOCHS.map((pt, i) => (
            <text
              key={pt.epoch}
              x={px(i)}
              y={PLOT.bottom + 18}
              textAnchor="middle"
              fontSize="9.5"
              fill={i === hoverIdx ? "var(--fg)" : "var(--fg-3)"}
            >
              E{pt.epoch}
            </text>
          ))}

          <rect
            x={PLOT.left}
            y={PLOT.top}
            width={PLOT.right - PLOT.left}
            height={PLOT.bottom - PLOT.top}
            fill="transparent"
            onPointerMove={onPointerMove}
          />
        </svg>

        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-3" aria-live="polite">
          <p className="meta-mono text-fg">
            Epoch {current.epoch} — mAP@50 <span className="text-accent">{current.map50}%</span> · Recall{" "}
            {current.recall}% · Precision {current.precision}% · mAP@50-95 {current.map5095}%
          </p>
          <p className="meta-mono text-fg-3">Hover or arrow-key across checkpoints</p>
        </div>

        <table className="sr-only">
          <caption>YOLOv8s training metrics per epoch checkpoint from results.csv</caption>
          <thead>
            <tr>
              <th scope="col">Epoch</th>
              <th scope="col">mAP@50</th>
              <th scope="col">Recall</th>
              <th scope="col">Precision</th>
              <th scope="col">mAP@50-95</th>
            </tr>
          </thead>
          <tbody>
            {EPOCHS.map((pt) => (
              <tr key={pt.epoch}>
                <th scope="row">Epoch {pt.epoch}</th>
                <td>{pt.map50}%</td>
                <td>{pt.recall}%</td>
                <td>{pt.precision}%</td>
                <td>{pt.map5095}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="border border-line bg-raised p-4">
          <p className="label-mono text-fg-3">PlateTracker deduplication rules</p>
          <dl className="mt-3 divide-y divide-line">
            <div className="flex justify-between gap-4 py-2">
              <dt className="meta-mono text-fg-2">Bounding-box IoU gate</dt>
              <dd className="tabular meta-mono text-fg">IOU_THRESHOLD = 0.5</dd>
            </div>
            <div className="flex justify-between gap-4 py-2">
              <dt className="meta-mono text-fg-2">OCR text similarity</dt>
              <dd className="tabular meta-mono text-fg">SIMILARITY_THRESHOLD = 0.85</dd>
            </div>
            <div className="flex justify-between gap-4 py-2">
              <dt className="meta-mono text-fg-2">8×8 Perceptual hash</dt>
              <dd className="tabular meta-mono text-fg">hash_sim &gt; 0.8</dd>
            </div>
            <div className="flex justify-between gap-4 py-2">
              <dt className="meta-mono text-fg-2">Confidence &amp; stride</dt>
              <dd className="tabular meta-mono text-fg">conf ≥ 0.8 · FRAME_SKIP = 5</dd>
            </div>
          </dl>
        </div>

        <div className="border border-line bg-raised p-4">
          <p id={`${baseId}-csv-caption`} className="label-mono mb-3 text-fg-3">
            Sample archived run output (20250820_121014_DetectRecognise)
          </p>
          <div tabIndex={0} role="region" aria-labelledby={`${baseId}-csv-caption`} className={styles.tableWrap}>
            <table className={styles.rTable}>
              <caption className="sr-only">Sample number plate OCR rows from archived inference run</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="label-mono py-1.5 pr-3 font-medium text-fg-3">
                    Plate
                  </th>
                  <th scope="col" className="label-mono py-1.5 pr-3 font-medium text-fg-3">
                    Time
                  </th>
                  <th scope="col" className="label-mono py-1.5 pr-3 font-medium text-fg-3">
                    BBox [x1,y1,x2,y2]
                  </th>
                  <th scope="col" className="label-mono py-1.5 text-right font-medium text-fg-3">
                    Score
                  </th>
                </tr>
              </thead>
              <tbody>
                {ARCHIVED_DETECTIONS.map((row) => (
                  <tr key={row.text} className="border-b border-line/70 last:border-b-0">
                    <th scope="row" className="tabular py-2 pr-3 font-mono text-[12px] font-medium text-accent">
                      {row.text}
                    </th>
                    <td data-label="Time" className="tabular meta-mono py-2 pr-3 text-fg-2">
                      {row.time}
                    </td>
                    <td data-label="BBox" className="tabular meta-mono py-2 pr-3 text-fg-3">
                      {row.bbox}
                    </td>
                    <td data-label="Score" className="tabular meta-mono py-2 text-right text-fg">
                      {row.conf}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Verified Visual Model Output Gallery */}
      <div className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
        <button
          type="button"
          onClick={() =>
            onInspectMedia({
              eyebrow: "YOLOv8s ANPR Model",
              title: "Validation Batch Detections & Training Curves",
              externalUrl: "https://github.com/mohit9998A/ANPR-system",
              externalLabel: "View Model Artifacts on GitHub",
              slides: [
                {
                  kind: "image",
                  label: "Validation Detections",
                  src: anprPredictionsImg,
                  alt: "YOLOv8s validation batch predictions showing bounding boxes on license plates",
                  caption: "Newtrainedmodel/number_plate_model/val_batch0_pred.jpg (95.19% peak mAP@50).",
                },
                {
                  kind: "image",
                  label: "Training Curves",
                  src: anprResultsImg,
                  alt: "YOLOv8s 140-epoch training loss and mAP curves",
                  caption: "Newtrainedmodel/number_plate_model/results.png — 140 epochs on Tesla T4 GPU.",
                },
              ],
            })
          }
          className="group flex flex-col overflow-hidden border border-line-strong bg-raised text-left transition-colors hover:border-accent"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-[#151719]">
            <Image
              src={anprPredictionsImg}
              alt="YOLOv8s validation batch predictions preview"
              fill
              sizes="(min-width: 1024px) 460px, 92vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <div>
              <p className="label-mono text-accent">Verified Output</p>
              <p className="mt-0.5 text-small font-medium text-fg">YOLOv8s Validation Predictions</p>
            </div>
            <Expand aria-hidden className="size-4 shrink-0 text-fg-3 group-hover:text-accent" />
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onInspectMedia({
              eyebrow: "YOLOv8s Training",
              title: "140-Epoch Loss, Precision, Recall & mAP Curves",
              externalUrl: "https://github.com/mohit9998A/ANPR-system",
              externalLabel: "View Model Artifacts on GitHub",
              slides: [
                {
                  kind: "image",
                  label: "Training Curves",
                  src: anprResultsImg,
                  alt: "YOLOv8s 140-epoch training loss and mAP curves",
                  caption: "Newtrainedmodel/number_plate_model/results.png — 140 epochs on Tesla T4 GPU.",
                },
                {
                  kind: "image",
                  label: "Validation Detections",
                  src: anprPredictionsImg,
                  alt: "YOLOv8s validation batch predictions showing bounding boxes on license plates",
                  caption: "Newtrainedmodel/number_plate_model/val_batch0_pred.jpg.",
                },
              ],
            })
          }
          className="group flex flex-col overflow-hidden border border-line-strong bg-raised text-left transition-colors hover:border-accent"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-[#151719]">
            <Image
              src={anprResultsImg}
              alt="YOLOv8s 140-epoch training results plot preview"
              fill
              sizes="(min-width: 1024px) 460px, 92vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <div>
              <p className="label-mono text-accent">Training Telemetry</p>
              <p className="mt-0.5 text-small font-medium text-fg">140-Epoch Metrics Plot (results.png)</p>
            </div>
            <Expand aria-hidden className="size-4 shrink-0 text-fg-3 group-hover:text-accent" />
          </div>
        </button>
      </div>
    </div>
  );
}

/* ── Tab 4: Official Indian Patent Sheet ──────────────────────────── */

function PatentRecordView({ onInspectMedia }: { onInspectMedia: (payload: MediaPreviewPayload) => void }) {
  return (
    <div className="grid gap-5 border border-line bg-raised p-4 sm:p-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
      <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="label-mono text-accent">{patent.status} · inPASS Record</p>
          <p className="mt-1.5 font-display text-[1.125rem] font-semibold tracking-[-0.015em] text-fg">
            {patent.title}
          </p>
        </div>
        <span className="tabular label-mono border border-accent/60 bg-accent-wash px-2.5 py-1 text-accent">
          Pub. {patent.publicationNumber} ({patent.publicationType})
        </span>
      </div>

      <dl className="mt-2 divide-y divide-line">
        <div className="grid grid-cols-1 gap-1 py-3 xs:grid-cols-[10rem_1fr] xs:gap-4">
          <dt className="label-mono pt-0.5 text-fg-3">Application No.</dt>
          <dd className="flex flex-wrap items-center gap-3">
            <span className="tabular font-mono text-[1.0625rem] font-medium text-fg">
              {patent.applicationNumber}
            </span>
            <CopyButton value={patent.applicationNumber} label="Copy number" />
          </dd>
        </div>
        <div className="grid grid-cols-1 gap-1 py-3 xs:grid-cols-[10rem_1fr] xs:gap-4">
          <dt className="label-mono pt-0.5 text-fg-3">Dates</dt>
          <dd className="text-small text-fg">
            Filed {patent.filingDate} · Published {patent.publicationDate}
          </dd>
        </div>
        <div className="grid grid-cols-1 gap-1 py-3 xs:grid-cols-[10rem_1fr] xs:gap-4">
          <dt className="label-mono pt-0.5 text-fg-3">Field / IPC</dt>
          <dd className="min-w-0 break-words meta-mono text-fg-2">
            {patent.field} — {patent.ipc}
          </dd>
        </div>
        <div className="grid grid-cols-1 gap-1 py-3 xs:grid-cols-[10rem_1fr] xs:gap-4">
          <dt className="label-mono pt-0.5 text-fg-3">Inventors</dt>
          <dd className="text-small text-fg">{patent.inventors}</dd>
        </div>
        <div className="grid grid-cols-1 gap-1 py-3 xs:grid-cols-[10rem_1fr] xs:gap-4">
          <dt className="label-mono pt-0.5 text-fg-3">Applicant</dt>
          <dd className="text-small text-fg">{patent.applicant}</dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-line pt-4">
        <TextLink href={patent.searchUrl} external className="text-small">
          Verify on IP India public search
        </TextLink>
        <TextLink href="#research" className="text-small">
          Jump to Research &amp; Patent section
        </TextLink>
      </div>
      </div>

      <button
        type="button"
        onClick={() =>
          onInspectMedia({
            eyebrow: "Official Patent Proof",
            title: "Indian Patent Publication 52/2025 (inPASS)",
            externalUrl: patent.searchUrl,
            externalLabel: "Verify on IP India",
            slides: [
              {
                kind: "image",
                label: "inPASS Publication Record",
                src: patentRecordImg,
                alt: "Official Indian Patent Advanced Search System record 52/2025 for Application 202511110608",
                caption: "Official inPASS publication record: Application No. 202511110608 · Publication No. 52/2025 (26/12/2025).",
              },
            ],
          })
        }
        className="group flex flex-col overflow-hidden border border-line-strong bg-sunken text-left transition-colors hover:border-accent"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-white">
          <Image
            src={patentRecordImg}
            alt="Official Indian Patent publication record 52/2025 thumbnail"
            fill
            sizes="(min-width: 1024px) 340px, 92vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex items-center justify-between gap-2 px-3.5 py-3">
          <div>
            <p className="label-mono text-accent">inPASS Proof</p>
            <p className="mt-0.5 text-small font-medium text-fg">Inspect Official Filing Sheet</p>
          </div>
          <Expand aria-hidden className="size-4 shrink-0 text-fg-3 group-hover:text-accent" />
        </div>
      </button>
    </div>
  );
}

/* ── Main Figure Shell ────────────────────────────────────────────── */

export function SmartTollSystem() {
  const [active, setActive] = useState<TabId>("architecture");
  const [modalItem, setModalItem] = useState<MediaPreviewPayload | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const currentTab = TABS.find((t) => t.id === active)!;

  const selectTab = (id: TabId, index: number) => {
    setActive(id);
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
    <figure aria-labelledby={`${baseId}-caption`} className={cn(styles.root, "corner-marks p-4 sm:p-6 lg:p-8")}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pb-4">
        <p id={`${baseId}-caption`} className="label-mono text-fg-2">
          Fig. 7 — Contactless Smart Toll &amp; ANPR engineering console
        </p>
        <p className="meta-mono text-fg-3">Indian Patent 52/2025 · App. 202511110608</p>
      </div>

      <div className="overflow-hidden border border-line-strong bg-sunken/40">
        <div role="tablist" aria-label="Smart toll system engineering views" className={styles.tablist}>
          {TABS.map((tab, index) => {
            const selected = tab.id === active;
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

        <div className="border-b border-line bg-raised/40 px-4 py-3 sm:px-6">
          <p className="meta-mono text-fg-2">{currentTab.summary}</p>
        </div>

        {/* Pad inside child wrappers rather than on [role="tabpanel"] itself */}
        <div role="tabpanel" aria-labelledby={`${baseId}-tab-architecture`} hidden={active !== "architecture"} tabIndex={active === "architecture" ? 0 : undefined}>
          <div className="min-w-0 p-4 sm:p-6">
            <ArchitectureView baseId={baseId} />
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={`${baseId}-tab-engine`} hidden={active !== "engine"} tabIndex={active === "engine" ? 0 : undefined}>
          <div className="min-w-0 p-4 sm:p-6">
            <DecisionEngineView />
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={`${baseId}-tab-vision`} hidden={active !== "vision"} tabIndex={active === "vision" ? 0 : undefined}>
          <div className="min-w-0 p-4 sm:p-6">
            <VisionBenchmarksView baseId={baseId} onInspectMedia={setModalItem} />
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={`${baseId}-tab-patent`} hidden={active !== "patent"} tabIndex={active === "patent" ? 0 : undefined}>
          <div className="min-w-0 p-4 sm:p-6">
            <PatentRecordView onInspectMedia={setModalItem} />
          </div>
        </div>
      </div>

      <figcaption className="meta-mono mt-3 text-fg-3">
        Architecture, YOLOv8s training benchmarks and patent fields reflect the verified repository and inPASS
        record; crossing presets simulate the 5-step controller logic.
      </figcaption>

      <MediaPreviewModal item={modalItem} onClose={() => setModalItem(null)} />
    </figure>
  );
}
