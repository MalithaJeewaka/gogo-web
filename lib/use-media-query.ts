"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribe to a CSS media query. Returns `serverValue` during prerender and
 * hydration, then the real value. Prefer CSS (Tailwind breakpoints) for layout;
 * use this only when something must not mount at all (WebGL, cursor effects).
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue
  );
}

export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)", true);

/** true on desktops/laptops (fine pointer, 1024px and wider). */
export const useIsDesktop = () => useMediaQuery("(min-width: 1024px)", false);
