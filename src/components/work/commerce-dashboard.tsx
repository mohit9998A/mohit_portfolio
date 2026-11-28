"use client";

import { AlertTriangle, Check, Flag, X } from "lucide-react";
import { type KeyboardEvent, type PointerEvent, type ReactElement, type ReactNode, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/* Categorical palette validated with the dataviz validator against the dashboard
   surface #121518 (dark band, chroma floor, all-pairs CVD ΔE ≥ 10.5, contrast ≥ 3:1). */
const PLATFORMS = [
  { name: "Blinkit", color: "#6f8ff0" },
  { name: "Zepto", color: "#d08a3c" },
  { name: "Instamart", color: "#2fa891" },
] as const;

const SURFACE = "#121518";

type ModuleId =
  | "price"
  | "trends"
  | "promotions"
  | "availability"
  | "pincode"
  | "rank"
  | "observations"
  | "authenticity"
  | "health"
  | "report";

const MODULES: { id: ModuleId; label: string; summary: string }[] = [
  { id: "price", label: "Price Matrix", summary: "Selling price per SKU on each platform. Lowest price is boxed." },
  { id: "trends", label: "Compare & Trends", summary: "Weekly price index by platform, week 1 = 100." },
  { id: "promotions", label: "Promotions", summary: "Offers detected on monitored listings." },
  { id: "availability", label: "Availability", summary: "Share of sample pincodes showing the SKU in stock." },
  { id: "pincode", label: "Pincode Map", summary: "Stock status of one SKU across sample pincodes." },
  { id: "rank", label: "My Rank", summary: "Search position for tracked keywords on each platform." },
  { id: "observations", label: "Observations", summary: "Plain-language findings generated from the latest crawl." },
  { id: "authenticity", label: "Authenticity", summary: "Listing checks against the brand catalogue." },
  { id: "health", label: "Data Health", summary: "Coverage and freshness of the latest crawl." },
  { id: "report", label: "Generate Report", summary: "A report assembled from the modules above." },
];

/* ── Shared bits ───────────────────────────────────────────────────── */

function Th({ children, align = "right", className }: { children: ReactNode; align?: "left" | "right"; className?: string }) {
  return (
    <th scope="col" className={cn("label-mono py-2 font-medium text-fg-3", align === "right" ? "text-right" : "text-left", className)}>
      {children}
    </th>
  );
}

function TableFrame({ children }: { children: ReactNode }) {
  return <div className="-mx-1 overflow-x-auto px-1">{children}</div>;
}

/* ── Views ─────────────────────────────────────────────────────────── */

const SKUS = [
  { sku: "SKU A", pack: "500 g", prices: [249, 255, 239] },
  { sku: "SKU B", pack: "1 kg", prices: [430, 415, 449] },
  { sku: "SKU C", pack: "200 g", prices: [129, 129, 135] },
  { sku: "SKU D", pack: "750 ml", prices: [315, 299, 309] },
  { sku: "SKU E", pack: "250 g", prices: [189, 199, 179] },
];

function PriceMatrix() {
  return (
    <TableFrame>
      <table className="w-full border-collapse sm:min-w-[30rem]">
        <caption className="sr-only">Illustrative selling prices per SKU and platform</caption>
        <thead>
          <tr className="border-b border-line">
            <Th align="left">SKU</Th>
            {PLATFORMS.map((p) => (
              <Th key={p.name}>{p.name}</Th>
            ))}
            <Th className="hidden sm:table-cell">Spread</Th>
          </tr>
        </thead>
        <tbody>
          {SKUS.map((row) => {
            const min = Math.min(...row.prices);
            const max = Math.max(...row.prices);
            return (
              <tr key={row.sku} className="border-b border-line/70">
                <th scope="row" className="py-2.5 text-left font-normal">
                  <span className="text-small text-fg">{row.sku}</span>{" "}
                  <span className="meta-mono block text-fg-3 sm:inline">{row.pack}</span>
                </th>
                {row.prices.map((price, i) => (
                  <td key={PLATFORMS[i].name} className="py-2.5 text-right">
                    <span
                      className={cn(
                        "tabular meta-mono inline-block rounded-[3px] px-1.5 py-0.5",
                        price === min ? "bg-accent-wash text-fg ring-1 ring-accent/70" : "text-fg-2",
                      )}
                    >
                      ₹{price}
                      {price === min ? <span className="sr-only"> (lowest)</span> : null}
                    </span>
                  </td>
                ))}
                <td className="tabular meta-mono hidden py-2.5 text-right text-fg sm:table-cell">₹{max - min}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </TableFrame>
  );
}

const TREND = [
  { ...PLATFORMS[0], values: [100, 101, 99, 98, 99, 97, 96, 97] },
  { ...PLATFORMS[1], values: [100, 102, 101, 103, 101, 100, 99, 98] },
  { ...PLATFORMS[2], values: [100, 99, 100, 99, 101, 102, 101, 100] },
];
const CHART = { w: 560, h: 220, left: 34, right: 484, top: 14, bottom: 182, min: 94, max: 106 };
const xAt = (i: number) => CHART.left + (i * (CHART.right - CHART.left)) / 7;
const yAt = (v: number) => CHART.bottom - ((v - CHART.min) / (CHART.max - CHART.min)) * (CHART.bottom - CHART.top);

function TrendsChart() {
  const [hover, setHover] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const onMove = (event: PointerEvent<SVGRectElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const box = svg.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * CHART.w;
    const index = Math.round(((x - CHART.left) / (CHART.right - CHART.left)) * 7);
    setHover(Math.min(7, Math.max(0, index)));
  };

  const onKey = (event: KeyboardEvent<SVGSVGElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    setHover((h) => {
      const base = h ?? (event.key === "ArrowRight" ? -1 : 8);
      return Math.min(7, Math.max(0, base + (event.key === "ArrowRight" ? 1 : -1)));
    });
  };

  return (
    <div>
      <ul className="flex flex-wrap gap-x-5 gap-y-1" aria-label="Legend">
        {TREND.map((s) => (
          <li key={s.name} className="meta-mono flex items-center gap-2 text-fg-2">
            <span aria-hidden className="h-0.5 w-4 rounded-full" style={{ background: s.color }} />
            {s.name}
          </li>
        ))}
      </ul>

      <div className="relative mt-3">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${CHART.w} ${CHART.h}`}
          className="w-full overflow-visible"
          role="img"
          aria-label="Line chart of an illustrative weekly price index for Blinkit, Zepto and Instamart over eight weeks. Use left and right arrow keys to inspect weeks."
          tabIndex={0}
          onKeyDown={onKey}
          onBlur={() => setHover(null)}
        >
          {[96, 100, 104].map((v) => (
            <g key={v}>
              <line x1={CHART.left} x2={CHART.right} y1={yAt(v)} y2={yAt(v)} stroke="var(--line)" strokeDasharray={v === 100 ? undefined : "2 4"} />
              <text x={CHART.left - 8} y={yAt(v) + 3} textAnchor="end" fontSize="10" fill="var(--fg-3)">
                {v}
              </text>
            </g>
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <text key={i} x={xAt(i)} y={CHART.h - 14} textAnchor="middle" fontSize="10" fill="var(--fg-3)">
              W{i + 1}
            </text>
          ))}

          {TREND.map((s) => (
            <polyline
              key={s.name}
              points={s.values.map((v, i) => `${xAt(i)},${yAt(v)}`).join(" ")}
              fill="none"
              stroke={s.color}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}

          {/* Direct labels at the line ends */}
          {TREND.map((s) => (
            <text key={s.name} x={CHART.right + 10} y={yAt(s.values[7]) + 3.5} fontSize="10.5" fill="var(--fg-2)">
              {s.name}
            </text>
          ))}

          {hover !== null ? (
            <g>
              <line x1={xAt(hover)} x2={xAt(hover)} y1={CHART.top} y2={CHART.bottom} stroke="var(--fg-3)" strokeWidth={1} />
              {TREND.map((s) => (
                <circle key={s.name} cx={xAt(hover)} cy={yAt(s.values[hover])} r={4} fill={s.color} stroke={SURFACE} strokeWidth={2} />
              ))}
            </g>
          ) : null}

          <rect
            x={CHART.left - 12}
            y={CHART.top}
            width={CHART.right - CHART.left + 24}
            height={CHART.bottom - CHART.top}
            fill="transparent"
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
          />
        </svg>

        {hover !== null ? (
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 z-10 w-36 -translate-x-1/2 rounded-[4px] border border-line-strong bg-raised px-3 py-2 shadow-lg"
            style={{ left: `${(Math.min(Math.max(xAt(hover), 90), 470) / CHART.w) * 100}%` }}
          >
            <p className="label-mono text-fg-3">Week {hover + 1}</p>
            <ul className="mt-1.5 space-y-1">
              {TREND.map((s) => (
                <li key={s.name} className="meta-mono flex items-center justify-between gap-2 text-fg">
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden className="size-2 rounded-full" style={{ background: s.color }} />
                    {s.name}
                  </span>
                  <span className="tabular">{s.values[hover]}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <table className="sr-only">
        <caption>Illustrative weekly price index (week 1 = 100)</caption>
        <thead>
          <tr>
            <th scope="col">Week</th>
            {TREND.map((s) => (
              <th key={s.name} scope="col">
                {s.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 8 }, (_, i) => (
            <tr key={i}>
              <th scope="row">Week {i + 1}</th>
              {TREND.map((s) => (
                <td key={s.name}>{s.values[i]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const PROMOTIONS = [
  { platform: "Blinkit", offer: "Flat 15% off", sku: "SKU B", status: "Active" },
  { platform: "Zepto", offer: "Buy 2, save ₹40", sku: "SKU A", status: "Active" },
  { platform: "Instamart", offer: "Combo with SKU D", sku: "SKU E", status: "Active" },
  { platform: "Zepto", offer: "₹25 off above ₹199", sku: "SKU C", status: "Ended" },
];

function Promotions() {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {PROMOTIONS.map((promo) => (
        <li key={promo.platform + promo.offer} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-3 sm:grid-cols-[7rem_1fr_5rem_4.5rem] sm:items-center">
          <span className="meta-mono text-fg-2">{promo.platform}</span>
          <span className="order-3 font-mono text-[12.5px] text-fg sm:order-none">{promo.offer}</span>
          <span className="meta-mono order-4 text-fg-3 sm:order-none">{promo.sku}</span>
          <span className={cn("label-mono text-right", promo.status === "Active" ? "text-fg" : "text-fg-3")}>
            {promo.status}
          </span>
        </li>
      ))}
    </ul>
  );
}

const AVAILABILITY = [
  { name: "Blinkit", value: 92 },
  { name: "Zepto", value: 84 },
  { name: "Instamart", value: 77 },
];

function Availability() {
  return (
    <div className="space-y-5">
      {AVAILABILITY.map((row) => (
        <div key={row.name} className="grid grid-cols-[5.5rem_1fr_3rem] items-center gap-3">
          <span className="meta-mono text-fg-2">{row.name}</span>
          <span className="h-2.5 bg-sunken">
            <span className="block h-full rounded-r-[4px] bg-accent" style={{ width: `${row.value}%` }} />
          </span>
          <span className="tabular meta-mono text-right text-fg">{row.value}%</span>
        </div>
      ))}
      <p className="meta-mono text-fg-3">In stock across 24 sample pincodes, SKU A, latest crawl.</p>
    </div>
  );
}

type Stock = "in" | "low" | "out";
const STOCK: Stock[] = [
  "in", "in", "low", "in", "in", "out",
  "in", "in", "in", "low", "in", "in",
  "in", "in", "out", "in", "low", "in",
  "in", "in", "in", "in", "low", "in",
];
const STOCK_META: Record<Stock, { label: string; cell: string; icon: typeof Check; tone: string }> = {
  in: { label: "In stock", cell: "bg-fg/[0.06]", icon: Check, tone: "text-fg-2" },
  low: { label: "Low stock", cell: "bg-amber-soft/20", icon: AlertTriangle, tone: "text-amber-soft" },
  out: { label: "Out of stock", cell: "bg-alert-soft/20", icon: X, tone: "text-alert-soft" },
};

function PincodeMap() {
  return (
    <div>
      <ul className="grid grid-cols-4 gap-[2px] sm:grid-cols-6" aria-label="Sample pincodes and stock status">
        {STOCK.map((status, i) => {
          const meta = STOCK_META[status];
          const Icon = meta.icon;
          const pincode = 160001 + i;
          return (
            <li key={pincode} title={`${pincode} — ${meta.label}`} className={cn("flex items-center justify-between gap-1 px-2 py-2.5", meta.cell)}>
              <span className="tabular font-mono text-[10px] text-fg-2">{pincode}</span>
              <Icon aria-hidden strokeWidth={2} className={cn("size-3.5", meta.tone)} />
              <span className="sr-only">{meta.label}</span>
            </li>
          );
        })}
      </ul>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2" aria-label="Legend">
        {(Object.keys(STOCK_META) as Stock[]).map((key) => {
          const meta = STOCK_META[key];
          const Icon = meta.icon;
          return (
            <li key={key} className="meta-mono flex items-center gap-1.5 text-fg-2">
              <Icon aria-hidden strokeWidth={2} className={cn("size-3.5", meta.tone)} />
              {meta.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const RANKS = [
  { keyword: "peanut butter", ranks: [3, 5, 2], change: [1, -2, 0] },
  { keyword: "protein bar", ranks: [7, 4, 6], change: [-1, 2, 1] },
  { keyword: "rolled oats", ranks: [2, 3, 4], change: [0, 1, -1] },
  { keyword: "multigrain bread", ranks: [5, 8, 3], change: [2, 0, 1] },
];

function MyRank() {
  return (
    <TableFrame>
      <table className="w-full border-collapse sm:min-w-[30rem]">
        <caption className="sr-only">Illustrative search positions for tracked keywords</caption>
        <thead>
          <tr className="border-b border-line">
            <Th align="left">Keyword</Th>
            {PLATFORMS.map((p) => (
              <Th key={p.name}>{p.name}</Th>
            ))}
          </tr>
        </thead>
        <tbody>
          {RANKS.map((row) => (
            <tr key={row.keyword} className="border-b border-line/70">
              <th scope="row" className="py-2.5 text-left text-small font-normal text-fg">
                {row.keyword}
              </th>
              {row.ranks.map((rank, i) => {
                const delta = row.change[i];
                return (
                  <td key={PLATFORMS[i].name} className="tabular meta-mono py-2.5 text-right text-fg">
                    #{rank}{" "}
                    <span className="text-fg-3">
                      {delta === 0 ? "–" : delta > 0 ? `▲${delta}` : `▼${Math.abs(delta)}`}
                    </span>
                    <span className="sr-only">
                      {delta === 0 ? ", no change" : delta > 0 ? `, up ${delta}` : `, down ${Math.abs(delta)}`}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </TableFrame>
  );
}

const OBSERVATIONS = [
  { tag: "Price gap", text: "SKU B is ₹15 above the lowest competitor price on Zepto in 6 of 24 sample pincodes." },
  { tag: "Stock risk", text: "SKU E showed low stock on Instamart in the 1600xx cluster on two consecutive crawls." },
  { tag: "Promotion", text: "A ‘Buy 2, save ₹40’ offer started on Zepto; SKU A dropped two places for ‘peanut butter’." },
];

function Observations() {
  return (
    <ol className="space-y-3">
      {OBSERVATIONS.map((item) => (
        <li key={item.tag} className="border-l-2 border-accent/70 bg-fg/[0.03] py-3 pl-4 pr-3">
          <p className="label-mono text-accent">{item.tag}</p>
          <p className="mt-1 font-mono text-[12.5px] leading-relaxed text-fg">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

const CHECKS = [
  { check: "Title matches catalogue", result: [true, true, true] },
  { check: "MRP matches", result: [true, true, false] },
  { check: "Pack size matches", result: [true, true, true] },
  { check: "Images match brand assets", result: [true, false, true] },
  { check: "Seller is authorised", result: [true, true, true] },
];

function Authenticity() {
  return (
    <TableFrame>
      <table className="w-full border-collapse sm:min-w-[30rem]">
        <caption className="sr-only">Illustrative listing authenticity checks</caption>
        <thead>
          <tr className="border-b border-line">
            <Th align="left">Check</Th>
            {PLATFORMS.map((p) => (
              <Th key={p.name}>{p.name}</Th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CHECKS.map((row) => (
            <tr key={row.check} className="border-b border-line/70">
              <th scope="row" className="py-2.5 text-left text-small font-normal text-fg">
                {row.check}
              </th>
              {row.result.map((pass, i) => (
                <td key={PLATFORMS[i].name} className="py-2.5 text-right">
                  {pass ? (
                    <span className="meta-mono inline-flex items-center gap-1 text-fg-2">
                      <Check aria-hidden strokeWidth={2} className="size-3.5" /> Pass
                    </span>
                  ) : (
                    <span className="meta-mono inline-flex items-center gap-1 text-amber-soft">
                      <Flag aria-hidden strokeWidth={2} className="size-3.5" /> Review
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </TableFrame>
  );
}

const HEALTH = [
  { platform: "Blinkit", crawl: "06:00", pincodes: "24 / 24", listings: "1,180", status: "Complete" },
  { platform: "Zepto", crawl: "06:10", pincodes: "24 / 24", listings: "1,064", status: "Complete" },
  { platform: "Instamart", crawl: "06:20", pincodes: "22 / 24", listings: "912", status: "2 retries" },
];

function DataHealth() {
  return (
    <TableFrame>
      <table className="w-full border-collapse sm:min-w-[30rem]">
        <caption className="sr-only">Illustrative crawl coverage</caption>
        <thead>
          <tr className="border-b border-line">
            <Th align="left">Platform</Th>
            <Th className="hidden sm:table-cell">Last crawl</Th>
            <Th>Pincodes</Th>
            <Th className="hidden sm:table-cell">Listings</Th>
            <Th>Status</Th>
          </tr>
        </thead>
        <tbody>
          {HEALTH.map((row) => (
            <tr key={row.platform} className="border-b border-line/70">
              <th scope="row" className="py-2.5 text-left text-small font-normal text-fg">
                {row.platform}
              </th>
              <td className="tabular meta-mono hidden py-2.5 text-right text-fg-2 sm:table-cell">{row.crawl}</td>
              <td className="tabular meta-mono py-2.5 text-right text-fg-2">{row.pincodes}</td>
              <td className="tabular meta-mono hidden py-2.5 text-right text-fg-2 sm:table-cell">{row.listings}</td>
              <td className={cn("meta-mono py-2.5 text-right", row.status === "Complete" ? "text-fg" : "text-amber-soft")}>
                {row.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableFrame>
  );
}

const REPORT_SECTIONS = ["Price matrix", "Availability by pincode", "Promotions", "Rank changes", "Observations"];

function Report() {
  return (
    <div className="grid gap-6 sm:grid-cols-[1fr_9rem] sm:items-start">
      <div>
        <p className="font-display text-[1.0625rem] font-semibold">Weekly competitor report</p>
        <ul className="mt-3 space-y-2">
          {REPORT_SECTIONS.map((section) => (
            <li key={section} className="flex items-center gap-2 text-small text-fg-2">
              <Check aria-hidden strokeWidth={2} className="size-3.5 text-accent" />
              {section}
            </li>
          ))}
        </ul>
        <p className="meta-mono mt-4 text-fg-3">Generated automatically from the latest crawl.</p>
      </div>
      <div aria-hidden className="hidden aspect-[3/4] flex-col gap-1.5 rounded-[3px] border border-line-strong bg-raised p-3 sm:flex">
        <span className="h-1.5 w-2/3 bg-fg/50" />
        <span className="mt-1 h-1 w-full bg-fg/15" />
        <span className="h-1 w-5/6 bg-fg/15" />
        <span className="mt-2 grid flex-1 grid-cols-3 items-end gap-1">
          <span className="h-3/5 bg-accent/70" />
          <span className="h-4/5 bg-accent/70" />
          <span className="h-2/5 bg-accent/70" />
        </span>
        <span className="mt-2 h-1 w-full bg-fg/15" />
        <span className="h-1 w-3/4 bg-fg/15" />
      </div>
    </div>
  );
}

const VIEWS: Record<ModuleId, () => ReactElement> = {
  price: PriceMatrix,
  trends: TrendsChart,
  promotions: Promotions,
  availability: Availability,
  pincode: PincodeMap,
  rank: MyRank,
  observations: Observations,
  authenticity: Authenticity,
  health: DataHealth,
  report: Report,
};

/* ── Shell ─────────────────────────────────────────────────────────── */

export function CommerceDashboard() {
  const [active, setActive] = useState<ModuleId>("price");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const current = MODULES.find((m) => m.id === active)!;
  const View = VIEWS[active];

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = MODULES.length - 1;
    let next: number;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    setActive(MODULES[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <figure aria-labelledby={`${baseId}-caption`}>
      <div className="tone-dark overflow-hidden rounded-[10px] border border-[#2a2f34] shadow-[0_40px_90px_-48px_rgba(21,23,25,0.75)]" style={{ backgroundColor: SURFACE }}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-[4px] bg-accent font-mono text-[10px] font-semibold text-on-accent">
              CI
            </span>
            <p className="truncate text-small font-medium">
              Commerce Intelligence <span className="text-fg-3">/ Q-Commerce Revenue OS</span>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <ul className="hidden items-center gap-4 md:flex" aria-label="Platforms">
              {PLATFORMS.map((p) => (
                <li key={p.name} className="meta-mono flex items-center gap-1.5 text-fg-2">
                  <span aria-hidden className="size-2 rounded-full" style={{ background: p.color }} />
                  {p.name}
                </li>
              ))}
            </ul>
            <span className="label-mono rounded-[2px] border border-line-strong px-2 py-1 text-fg-2">Illustrative data</span>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-[12.5rem_minmax(0,1fr)]">
          <div
            role="tablist"
            aria-label="Platform modules"
            className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line p-2 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r lg:p-3"
          >
            {MODULES.map((module, index) => {
              const selected = module.id === active;
              return (
                <button
                  key={module.id}
                  ref={(el) => {
                    tabs.current[index] = el;
                  }}
                  id={`${baseId}-tab-${module.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(module.id)}
                  onKeyDown={(event) => onTabKey(event, index)}
                  className={cn(
                    "flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-[3px] px-3 py-2 text-left text-[0.8125rem] transition-colors duration-150",
                    selected ? "bg-fg/[0.08] text-fg" : "text-fg-2 hover:bg-fg/[0.04] hover:text-fg",
                  )}
                >
                  <span aria-hidden className={cn("hidden size-1.5 shrink-0 lg:block", selected ? "bg-accent" : "bg-line-strong")} />
                  {module.label}
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active}`}
            tabIndex={0}
            className="min-h-[24rem] min-w-0 p-4 sm:p-6 lg:min-h-[27rem]"
          >
            <div key={active} className="swap-in">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line pb-4">
                <p className="font-display text-[1.125rem] font-semibold tracking-[-0.015em]">{current.label}</p>
                <p className="meta-mono text-fg-3">{current.summary}</p>
              </div>
              <View />
            </div>
          </div>
        </div>
      </div>
      <figcaption id={`${baseId}-caption`} className="meta-mono mt-3 text-fg-3">
        Fig. 3 — Bonn Commerce Intelligence modules, rebuilt as an interactive mock-up. All figures are
        illustrative sample data, not real market prices.
      </figcaption>
    </figure>
  );
}
