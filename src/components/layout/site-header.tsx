"use client";

import { ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { navItems } from "@/content/site";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/lib/use-active-section";
import { MobileMenu } from "./mobile-menu";
import { Monogram } from "./monogram";

type Indicator = { x: number; w: number; visible: boolean };

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState<Indicator>({ x: 0, w: 0, visible: false });
  const [indicatorReady, setIndicatorReady] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const active = useActiveSection();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Active-section indicator: a cobalt rule that slides under the current link (CSS transition).
  useEffect(() => {
    const measure = () => {
      const link = active ? linkRefs.current[active] : null;
      setIndicator((prev) =>
        link ? { x: link.offsetLeft + 16, w: link.offsetWidth - 32, visible: true } : { ...prev, visible: false },
      );
    };
    measure();
    const frame = requestAnimationFrame(() => setIndicatorReady(true));
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [active]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b transition-[background-color,border-color] duration-300 ease-out",
          scrolled
            ? "border-line bg-paper/85 backdrop-blur-md backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-full items-center justify-between gap-6">
          <Monogram />

          <nav aria-label="Primary" className="hidden h-full lg:block">
            <ul className="relative flex h-full items-stretch">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id} className="flex">
                    <a
                      ref={(el) => {
                        linkRefs.current[item.id] = el;
                      }}
                      href={`#${item.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "flex items-center px-4 text-nav font-medium transition-colors duration-200",
                        isActive ? "text-fg" : "text-fg-2 hover:text-fg",
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li aria-hidden className="pointer-events-none absolute -bottom-px left-0">
                <span
                  className={cn(
                    "block h-0.5 bg-accent",
                    indicatorReady &&
                      "transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none",
                  )}
                  style={{
                    width: indicator.w,
                    transform: `translateX(${indicator.x}px)`,
                    opacity: indicator.visible ? 1 : 0,
                  }}
                />
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden h-10 items-center gap-1.5 rounded-[2px] border border-ink/80 px-4 text-nav font-medium text-ink transition-colors duration-200 hover:bg-ink hover:text-paper sm:inline-flex"
            >
              Let&apos;s Connect
              <ArrowUpRight aria-hidden strokeWidth={1.75} className="arrow-nudge size-4" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="-mr-2 inline-flex h-11 items-center gap-2.5 px-2 text-nav font-medium text-fg lg:hidden"
            >
              Menu
              <span aria-hidden className="flex w-5 flex-col gap-[5px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-3/5 self-end bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>
      {/* Sibling, not child: the header's backdrop-filter would trap a fixed overlay inside it. */}
      <MobileMenu open={menuOpen} onClose={closeMenu} active={active} returnFocusRef={menuButtonRef} />
    </>
  );
}
