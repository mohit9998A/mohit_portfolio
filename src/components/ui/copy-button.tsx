"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

function fallbackCopy(value: string) {
  const area = document.createElement("textarea");
  area.value = value;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(area);
  return ok;
}

type Props = { value: string; label: string; className?: string };

/** Copies a value and confirms in place ("Copy email" → "Copied"). */
export function CopyButton({ value, label, className }: Props) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {
      ok = fallbackCopy(value);
    }
    setState(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "group inline-flex h-8 items-center gap-1.5 rounded-[2px] border border-line-strong px-2.5 text-[0.8125rem] font-medium text-fg-2 transition-colors duration-200 hover:border-fg hover:text-fg",
        className,
      )}
    >
      {state === "copied" ? (
        <Check aria-hidden strokeWidth={2} className="size-3.5 text-accent" />
      ) : (
        <Copy aria-hidden strokeWidth={1.75} className="size-3.5" />
      )}
      <span>{state === "copied" ? "Copied" : state === "failed" ? "Copy failed — select the text" : label}</span>
      <span className="sr-only" aria-live="polite">
        {state === "copied" ? `${value} copied to clipboard` : ""}
      </span>
    </button>
  );
}
