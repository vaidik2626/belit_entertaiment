"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MQ } from "@/lib/media";

type ScrollApi = {
  /** Smoothly scroll to an element id, a selector, or a pixel offset. */
  scrollTo: (target: string | number | HTMLElement, opts?: { immediate?: boolean }) => void;
  /** Pause / resume scrolling (menus, preloader). */
  lock: (locked: boolean) => void;
};

const ScrollContext = createContext<ScrollApi>({
  scrollTo: () => {},
  lock: () => {},
});

export const useSmoothScroll = () => useContext(ScrollContext);

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger and
 * Lenis share one animation frame. Only for mouse/trackpad users without a
 * reduced-motion preference; touch devices keep native momentum scrolling.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [locked, setLocked] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Touch devices keep native momentum scrolling; reduced motion gets plain scrolling.
    if (window.matchMedia(MQ.reduced).matches || !window.matchMedia(MQ.finePointer).matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Keep Lenis in sync with scroll locks.
  useEffect(() => {
    const lenis = lenisRef.current;
    document.documentElement.classList.toggle("is-locked", locked);
    if (!lenis) return;
    if (locked) lenis.stop();
    else lenis.start();
  }, [locked]);

  // New route: Next resets native scroll; make Lenis agree and re-measure triggers.
  const firstRoute = useRef(true);
  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    lenisRef.current?.scrollTo(window.scrollY, { immediate: true, force: true });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  const scrollTo = useCallback<ScrollApi["scrollTo"]>((target, opts) => {
    let el: HTMLElement | number | null = null;
    if (typeof target === "number") el = target;
    else if (typeof target === "string") {
      const id = target.replace(/^\/?#/, "");
      el = id === "top" ? 0 : document.getElementById(id);
    } else el = target;
    if (el === null) return;

    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(el, { immediate: opts?.immediate, duration: 1.6, force: true });
    } else {
      const y = typeof el === "number" ? el : el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y, behavior: opts?.immediate ? "instant" : "smooth" });
    }
  }, []);

  const lock = useCallback((l: boolean) => setLocked(l), []);

  return <ScrollContext.Provider value={{ scrollTo, lock }}>{children}</ScrollContext.Provider>;
}
