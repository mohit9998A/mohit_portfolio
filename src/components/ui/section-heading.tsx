import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  id: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  className?: string;
};

/**
 * Section opener: a drafted rule, the section's nav name, and the heading.
 * The rule draws across when the section enters the viewport.
 */
export function SectionHeading({ id, label, title, intro, aside, className }: Props) {
  return (
    <header className={cn("grid-page gap-y-5", className)}>
      <div aria-hidden data-reveal="rule" className="col-span-full h-px bg-fg/80" />
      <div className="col-span-full flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="label-mono text-fg-2">{label}</p>
        {aside ? <p className="meta-mono text-fg-3">{aside}</p> : null}
      </div>
      <h2 id={id} className="col-span-full mt-4 text-display lg:col-span-7">
        {title}
      </h2>
      {intro ? (
        <p className="col-span-full max-w-[38ch] text-lede text-fg-2 lg:col-span-5 lg:mt-4 lg:self-end lg:justify-self-end">
          {intro}
        </p>
      ) : null}
    </header>
  );
}
