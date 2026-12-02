"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Footer reveal: the content rises into place as the page ends, the giant mark lifts last. */
export function FooterMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
        gsap.fromTo(
          "[data-footer-inner]",
          { yPercent: -12 },
          { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: true } },
        );
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-line]", {
          yPercent: 115,
          rotate: 2,
          duration: 1.3,
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 75%", once: true },
        });
        gsap.from("[data-footer-mark] > *", {
          yPercent: 60,
          autoAlpha: 0,
          duration: 1.6,
          stagger: 0.05,
          scrollTrigger: { trigger: "[data-footer-mark]", start: "top 98%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="overflow-hidden">
      <div data-footer-inner>{children}</div>
    </div>
  );
}
