"use client";

import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { type RefObject, useEffect, useRef } from "react";

import { mailto, navItems, site, socialLinks } from "@/content/site";
import { cn } from "@/lib/cn";
import { Monogram } from "./monogram";

type Props = {
  open: boolean;
  onClose: () => void;
  active: string | null;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen menu (pattern adapted from 21st.dev "Immersive Full Screen
 * Navigation"): clip-path reveal, staggered links, focus trap, Esc to close,
 * scroll lock, and internal scrolling on short viewports.
 */
export function MobileMenu({ open, onClose, active, returnFocusRef }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(true);

  // Scroll lock
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  // Focus trap + Escape
  useEffect(() => {
    if (!open) return;
    restoreFocus.current = true;
    const returnTarget = returnFocusRef.current;
    const panel = panelRef.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    const frame = requestAnimationFrame(() => focusables()[0]?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      if (restoreFocus.current) returnTarget?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  // Close if the viewport grows into the desktop layout
  useEffect(() => {
    if (!open) return;
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = () => query.matches && onClose();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open, onClose]);

  // Navigating to a section: release the scroll lock first so the jump lands.
  const navigate = () => {
    restoreFocus.current = false;
    document.documentElement.style.overflow = "";
    onClose();
  };

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-paper lg:hidden"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="shell flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line">
            <Monogram onClick={navigate} />
            <button
              type="button"
              onClick={onClose}
              className="-mr-2 inline-flex h-11 items-center gap-2 px-2 text-nav font-medium text-fg"
            >
              Close
              <X aria-hidden strokeWidth={1.5} className="size-5" />
            </button>
          </div>

          <nav aria-label="Mobile" className="shell flex-1 py-6">
            <ul>
              {navItems.map((item, index) => (
                <m.li
                  key={item.id}
                  className="border-b border-line"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16 + index * 0.07, duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={navigate}
                    aria-current={active === item.id ? "true" : undefined}
                    className="group flex items-baseline justify-between gap-4 py-4"
                  >
                    <span
                      className={cn(
                        "font-display text-[clamp(1.875rem,8vw,2.5rem)] font-semibold leading-none tracking-[-0.035em] transition-colors duration-200",
                        active === item.id ? "text-accent" : "text-fg group-hover:text-accent",
                      )}
                    >
                      {item.label}
                    </span>
                    <span className="meta-mono text-right text-fg-3">{item.hint}</span>
                  </a>
                </m.li>
              ))}
            </ul>
          </nav>

          <m.div
            className="shell shrink-0 pb-[max(2rem,env(safe-area-inset-bottom))]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <dl className="grid gap-3 border-t border-line pt-6 text-small">
              <div className="flex justify-between gap-4">
                <dt className="label-mono text-fg-3">Email</dt>
                <dd>
                  <a href={mailto} className="font-medium text-accent">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="label-mono text-fg-3">Phone</dt>
                <dd>
                  <a href={site.phone.href} className="font-medium text-fg">
                    {site.phone.display}
                  </a>
                </dd>
              </div>
            </dl>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-small font-medium text-fg"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden strokeWidth={1.75} className="arrow-nudge size-4" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={site.resumeFileName}
              className="group mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-accent text-[0.9375rem] font-medium text-on-accent"
            >
              Download Resume
              <ArrowUpRight aria-hidden strokeWidth={1.75} className="arrow-nudge size-4" />
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
