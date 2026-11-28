import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Arrow = "up-right" | "down" | "download" | "none";

function ArrowGlyph({ arrow }: { arrow: Arrow }) {
  if (arrow === "none") return null;
  if (arrow === "down")
    return (
      <ArrowDown
        aria-hidden
        strokeWidth={1.75}
        className="arrow-nudge arrow-nudge-down size-[1.05em] shrink-0 transition-transform duration-200"
      />
    );
  if (arrow === "download")
    return (
      <Download aria-hidden strokeWidth={1.75} className="size-[1.05em] shrink-0" />
    );
  return <ArrowUpRight aria-hidden strokeWidth={1.75} className="arrow-nudge size-[1.05em] shrink-0" />;
}

type BaseProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> & {
  href: string;
  children: ReactNode;
  /** Opens in a new tab with rel=noopener and an announced hint. */
  external?: boolean;
  arrow?: Arrow;
};

/** Inline text link with an optional nudging arrow. */
export function TextLink({ href, children, external, arrow = external ? "up-right" : "none", className, ...rest }: BaseProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex items-center gap-1.5 font-medium text-accent underline decoration-transparent decoration-1 underline-offset-[0.28em] transition-[color,text-decoration-color] duration-200 hover:text-accent-hover hover:decoration-current",
        className,
      )}
      {...rest}
    >
      <span>{children}</span>
      <ArrowGlyph arrow={arrow} />
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

type ButtonProps = BaseProps & {
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
};

/** Button-styled link. Cobalt is reserved for the primary call to action. */
export function ButtonLink({
  href,
  children,
  external,
  arrow = external ? "up-right" : "none",
  variant = "primary",
  size = "md",
  className,
  ...rest
}: ButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-[2px] font-medium transition-[background-color,color,border-color] duration-200 ease-out",
        size === "md" ? "h-12 px-5 text-[0.9375rem]" : "h-10 px-4 text-nav",
        variant === "primary"
          ? "bg-accent text-on-accent hover:bg-accent-hover"
          : "border border-fg/25 text-fg hover:border-fg hover:bg-fg hover:text-bg",
        className,
      )}
      {...rest}
    >
      <span>{children}</span>
      <ArrowGlyph arrow={arrow} />
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}
