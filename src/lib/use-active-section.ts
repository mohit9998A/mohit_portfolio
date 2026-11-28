"use client";

import { useEffect, useState } from "react";

/**
 * Scroll-spy: returns the `data-nav` group of the section crossing a thin
 * probe band just above the middle of the viewport.
 */
export function useActiveSection(): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    if (sections.length === 0) return;

    const visible = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target, entry.isIntersecting);
        const current = sections.find((section) => visible.get(section));
        setActive(current?.dataset.nav ?? null);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}
