import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** "MD / SYSTEMS ENGINEERING" — the typographic mark used in header, menu and footer. */
export function Monogram({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      className={cn("group inline-flex items-baseline gap-2 whitespace-nowrap text-fg", className)}
    >
      <span className="font-display text-[1.0625rem] font-semibold tracking-[-0.03em]">{site.initials}</span>
      <span aria-hidden className="text-stone">
        /
      </span>
      <span className="label-mono text-fg-2 transition-colors duration-200 group-hover:text-fg">
        {site.monogramSuffix}
      </span>
      {/* Accessible name keeps the visible text first (WCAG 2.5.3 Label in Name) */}
      <span className="sr-only">
        {" "}
        — {site.name}, back to top
      </span>
    </a>
  );
}
