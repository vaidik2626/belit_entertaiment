"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { MQ, useMediaQuery } from "@/lib/media";

/**
 * Desktop-only cursor: a precise dot plus a trailing ring. Elements can ask
 * for a labelled state with `data-cursor="View"` (any short label), or
 * `data-cursor="hover"` for a plain enlarge. Never rendered on touch
 * devices or when reduced motion is requested.
 */
export function Cursor() {
  const fine = useMediaQuery(MQ.finePointer);
  const reduced = useMediaQuery(MQ.reduced);
  const enabled = fine && !reduced;

  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3.out" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3.out" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.55, ease: "power3.out" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.55, ease: "power3.out" });

    let visible = false;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!visible) {
        visible = true;
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY });
        gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor], a, button, label, select, [role='tab']");
      if (!t) {
        ring.current?.setAttribute("data-state", "idle");
        setLabel(null);
        return;
      }
      const c = t.dataset.cursor;
      if (c && c !== "hover") {
        ring.current?.setAttribute("data-state", "label");
        setLabel(c);
      } else {
        ring.current?.setAttribute("data-state", "hover");
        setLabel(null);
      }
    };

    const leave = () => {
      visible = false;
      gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.3 });
    };
    const down = () => gsap.to(ring.current, { scale: 0.85, duration: 0.2 });
    const up = () => gsap.to(ring.current, { scale: 1, duration: 0.4, ease: "back.out(3)" });

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={ring}
        data-state="idle"
        className="cursor-ring invisible absolute left-0 top-0 flex items-center justify-center rounded-full opacity-0"
      >
        <span className="cursor-label font-sans text-[0.7rem] font-semibold text-ink">{label}</span>
      </div>
      <div ref={dot} className="invisible absolute left-0 top-0 h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone opacity-0 mix-blend-difference" />
    </div>
  );
}
