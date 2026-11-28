"use client";

import { AlertTriangle, Check, Flag, Minus } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";

type Status = "matched" | "mismatch" | "disputed";
type CheckState = "ok" | "fail" | "disputed" | "na";

type Txn = {
  id: string;
  date: string;
  order: number;
  courier: { billed: number; rate: number };
  captured: number | null;
  settled: number | null;
  bank: number | null;
  status: Status;
  checks: [CheckState, CheckState, CheckState];
  note: string;
};

// Illustrative ledger. Settlements assume a 2.36% gateway fee.
const TXNS: Txn[] = [
  { id: "24051", date: "04 Mar", order: 1249, courier: { billed: 84, rate: 84 }, captured: 1249, settled: 1219.52, bank: 1219.52, status: "matched", checks: ["ok", "ok", "ok"], note: "All three checks agree." },
  { id: "24052", date: "04 Mar", order: 899, courier: { billed: 112, rate: 96 }, captured: 899, settled: 877.78, bank: 877.78, status: "mismatch", checks: ["fail", "ok", "ok"], note: "Courier billed ₹16 above the rate card." },
  { id: "24053", date: "05 Mar", order: 2150, courier: { billed: 84, rate: 84 }, captured: 2150, settled: 2099.26, bank: 2099.26, status: "matched", checks: ["ok", "ok", "ok"], note: "All three checks agree." },
  { id: "24054", date: "05 Mar", order: 649, courier: { billed: 84, rate: 84 }, captured: 649, settled: 633.68, bank: null, status: "mismatch", checks: ["ok", "ok", "fail"], note: "Settlement has not been credited to the bank account." },
  { id: "24055", date: "06 Mar", order: 1575, courier: { billed: 96, rate: 96 }, captured: 1575, settled: null, bank: null, status: "disputed", checks: ["ok", "disputed", "na"], note: "Payment disputed by the customer; ₹1,575.00 is on hold." },
  { id: "24056", date: "06 Mar", order: 420, courier: { billed: 84, rate: 84 }, captured: 420, settled: 410.09, bank: 410.09, status: "matched", checks: ["ok", "ok", "ok"], note: "All three checks agree." },
  { id: "24057", date: "07 Mar", order: 3280, courier: { billed: 128, rate: 128 }, captured: 3280, settled: 3202.59, bank: 3152.59, status: "mismatch", checks: ["ok", "ok", "fail"], note: "Bank credit is ₹50.00 short of the settlement." },
];

const inr = (value: number | null) =>
  value === null ? "—" : `₹${value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const STATUS_META: Record<Status, { label: string; icon: typeof Check; className: string }> = {
  matched: { label: "Matched", icon: Check, className: "text-fg-2" },
  mismatch: { label: "Mismatch", icon: AlertTriangle, className: "text-amber" },
  disputed: { label: "Disputed", icon: Flag, className: "text-alert" },
};

const CHECK_META: Record<CheckState, { label: string; icon: typeof Check; className: string }> = {
  ok: { label: "Match", icon: Check, className: "text-fg-2" },
  fail: { label: "Mismatch", icon: AlertTriangle, className: "text-amber" },
  disputed: { label: "Disputed", icon: Flag, className: "text-alert" },
  na: { label: "Not applicable", icon: Minus, className: "text-fg-3" },
};

type Filter = "all" | Status;
const FILTERS: Filter[] = ["all", "matched", "mismatch", "disputed"];

function StatusLabel({ status }: { status: Status }) {
  const meta = STATUS_META[status];
  const Icon = meta.icon;
  return (
    <span className={cn("meta-mono inline-flex items-center gap-1.5", meta.className)}>
      <Icon aria-hidden strokeWidth={2} className="size-3.5" />
      {meta.label}
    </span>
  );
}

export function ReconciliationLedger() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState("24052");

  const rows = useMemo(() => (filter === "all" ? TXNS : TXNS.filter((t) => t.status === filter)), [filter]);
  const selected = rows.find((t) => t.id === selectedId) ?? rows[0];

  const counts = useMemo(
    () => ({
      all: TXNS.length,
      matched: TXNS.filter((t) => t.status === "matched").length,
      mismatch: TXNS.filter((t) => t.status === "mismatch").length,
      disputed: TXNS.filter((t) => t.status === "disputed").length,
    }),
    [],
  );

  const traces = [
    {
      label: "Courier charge vs rate card",
      detail: `${inr(selected.courier.billed)} billed · ${inr(selected.courier.rate)} rate`,
    },
    {
      label: "Razorpay capture vs order value",
      detail: `${inr(selected.captured)} captured · ${inr(selected.order)} order`,
    },
    {
      label: "Bank credit vs settlement",
      detail: `${inr(selected.bank)} credited · ${inr(selected.settled)} settled`,
    },
  ];

  return (
    <figure aria-labelledby="ledger-caption">
      <div className="overflow-hidden rounded-[6px] border border-line bg-raised shadow-[0_30px_70px_-50px_rgba(21,23,25,0.45)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <p className="text-small font-medium">
            Reconciliation <span className="text-fg-3">/ Orders, couriers, Razorpay, bank</span>
          </p>
          <span className="label-mono rounded-[2px] border border-line-strong px-2 py-1 text-fg-2">Illustrative data</span>
        </div>

        <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line px-3 py-2" role="group" aria-label="Filter transactions">
          {FILTERS.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={cn(
                "shrink-0 rounded-[3px] px-3 py-1.5 text-[0.8125rem] capitalize transition-colors duration-150",
                filter === key ? "bg-ink text-paper" : "text-fg-2 hover:bg-sunken hover:text-fg",
              )}
            >
              {key === "all" ? "All" : STATUS_META[key].label}{" "}
              <span className={cn("tabular font-mono text-[11px]", filter === key ? "text-paper/70" : "text-fg-3")}>
                {counts[key]}
              </span>
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Illustrative order and payment reconciliation. Select an order to trace its checks.</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="label-mono px-4 py-2 font-medium text-fg-3">Order</th>
                <th scope="col" className="label-mono hidden px-2 py-2 font-medium text-fg-3 sm:table-cell">Date</th>
                <th scope="col" className="label-mono px-2 py-2 text-right font-medium text-fg-3">Value</th>
                <th scope="col" className="label-mono hidden px-2 py-2 text-right font-medium text-fg-3 md:table-cell">Settled</th>
                <th scope="col" className="label-mono hidden px-2 py-2 text-right font-medium text-fg-3 xs:table-cell">Bank</th>
                <th scope="col" className="label-mono px-4 py-2 text-right font-medium text-fg-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((txn) => {
                const isSelected = txn.id === selected.id;
                return (
                  <tr
                    key={txn.id}
                    className={cn("border-b border-line/70 transition-colors duration-150 last:border-b-0", isSelected ? "bg-accent-wash" : "hover:bg-sunken/60")}
                  >
                    <th scope="row" className="px-4 py-2 font-normal">
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedId(txn.id)}
                        className={cn(
                          "tabular -mx-1 rounded-[2px] px-1 py-1 font-mono text-[12px] underline decoration-dotted underline-offset-4",
                          isSelected ? "text-accent decoration-accent" : "text-fg decoration-fg-3 hover:text-accent",
                        )}
                      >
                        #{txn.id}
                      </button>
                    </th>
                    <td className="meta-mono hidden px-2 py-2 text-fg-2 sm:table-cell">{txn.date}</td>
                    <td className="tabular meta-mono px-2 py-2 text-right text-fg">{inr(txn.order)}</td>
                    <td className="tabular meta-mono hidden px-2 py-2 text-right text-fg-2 md:table-cell">{inr(txn.settled)}</td>
                    <td className="tabular meta-mono hidden px-2 py-2 text-right text-fg-2 xs:table-cell">{inr(txn.bank)}</td>
                    <td className="px-4 py-2 text-right">
                      <StatusLabel status={txn.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Check trace for the selected order — a small tree in the site's schematic language */}
        <div className="border-t border-line bg-sunken/50 px-4 py-5 sm:px-5" aria-live="polite">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="text-small font-medium text-fg">
              Trace for order <span className="tabular font-mono">#{selected.id}</span>
            </p>
            <StatusLabel status={selected.status} />
          </div>
          <ul className="mt-4 border-l border-line-strong">
            {traces.map((trace, index) => {
              const state = selected.checks[index];
              const meta = CHECK_META[state];
              const Icon = meta.icon;
              return (
                <li key={trace.label} className="relative grid gap-1 py-1.5 pl-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-4">
                  <span aria-hidden className="absolute left-0 top-1/2 h-px w-3.5 bg-line-strong" />
                  <span className="text-small text-fg">{trace.label}</span>
                  <span className="flex items-center gap-3 sm:justify-end">
                    <span className="tabular meta-mono text-fg-3">{trace.detail}</span>
                    <span className={cn("meta-mono inline-flex items-center gap-1", meta.className)}>
                      <Icon aria-hidden strokeWidth={2} className="size-3.5" />
                      {meta.label}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 font-mono text-[12.5px] leading-relaxed text-fg-2">{selected.note}</p>
        </div>
      </div>
      <figcaption id="ledger-caption" className="meta-mono mt-3 text-fg-3">
        Fig. 6 — Transaction-level reconciliation. Select an order to see which check flagged it.
      </figcaption>
    </figure>
  );
}
