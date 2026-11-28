"use client";

import { useScroll } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useRef } from "react";

/**
 * Scroll-linked progress rail (adapted from Aceternity's Timeline): the cobalt
 * line fills as the reader moves through the roles. Uses scaleY (GPU-only)
 * instead of animating height. Static under reduced motion.
 */
export function TimelineRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 55%"] });

  return (
    <ol ref={ref} className="relative [--rail:0.4375rem] lg:[--rail:calc(25%+0.4375rem)]">
      <span aria-hidden className="absolute bottom-3 left-[var(--rail)] top-3 w-px bg-line" />
      <m.span
        aria-hidden
        className="absolute bottom-3 left-[var(--rail)] top-3 w-px origin-top bg-accent motion-reduce:hidden"
        style={{ scaleY: scrollYProgress }}
      />
      {children}
    </ol>
  );
}
