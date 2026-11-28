"use client";

import { useEffect } from "react";

/**
 * In-page navigation that stays accurate with `content-visibility: auto`.
 *
 * Native smooth scrolling fixes its destination when it starts. Deferred
 * sections then render mid-scroll, change height, and the jump lands in the
 * wrong place. This controller re-measures the target on every frame and
 * settles only once the target has stopped moving.
 */

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let activeToken = 0;

function headerOffset() {
  return parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
}

function destination(target: HTMLElement) {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const offset = target.id === "top" ? 0 : headerOffset();
  return Math.max(0, Math.min(max, window.scrollY + target.getBoundingClientRect().top - offset));
}

function scrollToTarget(target: HTMLElement, smooth: boolean) {
  const token = ++activeToken;
  const startY = window.scrollY;
  const startTime = performance.now();
  const duration = smooth ? Math.min(1200, 420 + Math.abs(destination(target) - startY) * 0.06) : 0;
  let lastEnd = Number.NaN;
  let stableFrames = 0;

  const frame = (now: number) => {
    if (token !== activeToken) return; // cancelled by a newer jump or by the visitor scrolling
    const end = destination(target);
    const progress = duration ? Math.min(1, (now - startTime) / duration) : 1;
    window.scrollTo({ top: progress < 1 ? startY + (end - startY) * easeInOutCubic(progress) : end, behavior: "instant" });
    if (progress < 1) {
      requestAnimationFrame(frame);
      return;
    }
    stableFrames = Math.abs(end - lastEnd) < 1 ? stableFrames + 1 : 0;
    lastEnd = end;
    if (stableFrames < 8 && now - startTime < duration + 2000) requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
}

function targetFor(hash: string) {
  if (hash.length < 2) return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

export function AnchorScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cancel = () => {
      activeToken++;
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href^='#']");
      const hash = link?.getAttribute("href");
      const target = hash ? targetFor(hash) : null;
      if (!hash || !target) return;

      event.preventDefault();
      if (window.location.hash !== hash) window.history.pushState(null, "", hash);
      scrollToTarget(target, !reducedMotion.matches);

      // Keyboard activation (detail === 0): continue tabbing from the destination.
      if (event.detail === 0) {
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    };

    const onPopState = () => {
      const target = targetFor(window.location.hash);
      if (target) scrollToTarget(target, false);
    };

    // A shared link such as /#contact: correct the browser's initial jump.
    const initial = targetFor(window.location.hash);
    if (initial) scrollToTarget(initial, false);

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", cancel);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, []);

  return null;
}
