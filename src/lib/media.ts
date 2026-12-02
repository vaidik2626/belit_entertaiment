"use client";

import { useSyncExternalStore } from "react";

/** Shared media queries for deciding how much motion to run. */
export const MQ = {
  reduced: "(prefers-reduced-motion: reduce)",
  /** A precise pointer that can hover — desktop/laptop with mouse or trackpad */
  finePointer: "(hover: hover) and (pointer: fine)",
  desktop: "(min-width: 1024px)",
} as const;

export function matches(query: string) {
  return typeof window !== "undefined" && window.matchMedia(query).matches;
}

export const prefersReducedMotion = () => matches(MQ.reduced);

/** Subscribe to a media query. Returns `fallback` during SSR. */
export function useMediaQuery(query: string, fallback = false) {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}
