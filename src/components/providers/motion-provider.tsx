"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

type Features = (typeof import("@/lib/motion-features"))["default"];

/**
 * Fetch Motion's features when the main thread is idle, or immediately on the
 * first interaction — whichever comes first. Nothing animated by Motion is
 * visible before then (mobile menu, timeline rail), so nothing waits on it.
 */
const loadFeatures = () =>
  new Promise<Features>((resolve) => {
    let started = false;
    const events = ["pointerdown", "keydown", "touchstart", "wheel"] as const;
    const start = () => {
      if (started) return;
      started = true;
      events.forEach((type) => window.removeEventListener(type, start));
      import("@/lib/motion-features").then((mod) => resolve(mod.default));
    };
    events.forEach((type) => window.addEventListener(type, start, { once: true, passive: true }));
    if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 2500 });
    else setTimeout(start, 1500);
  });

/** `reducedMotion="user"` disables transform/layout animation for people who prefer reduced motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
