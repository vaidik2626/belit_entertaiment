"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/media";
import { useIntro } from "./IntroProvider";
import { useSmoothScroll } from "./SmoothScroll";

const SEEN_KEY = "belit:intro-seen";

/**
 * First-load sequence: the wordmark is "switched on" left-to-right like a
 * light, then the curtain lifts to reveal the page. Runs once per session;
 * on later loads it gets out of the way immediately.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const { markReady } = useIntro();
  const { lock } = useSmoothScroll();

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const finish = () => {
        sessionStorage.setItem(SEEN_KEY, "1");
        lock(false);
        setDone(true);
      };

      let seen = false;
      try {
        seen = sessionStorage.getItem(SEEN_KEY) === "1";
      } catch {}

      if (seen || prefersReducedMotion()) {
        markReady();
        gsap.to(el, { autoAlpha: 0, duration: 0.45, ease: "power2.out", onComplete: finish });
        return;
      }

      lock(true);
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from("[data-pl-letter]", { yPercent: 105, duration: 0.9, delay: (i) => (i % 5) * 0.05 }, 0.1)
        .from("[data-pl-meta]", { autoAlpha: 0, y: 10, duration: 0.7 }, 0.4)
        .fromTo(
          "[data-pl-lit]",
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "power2.inOut" },
          0.45,
        )
        .fromTo("[data-pl-dot]", { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: "back.out(3)" }, 1.1)
        .add(markReady, 1.45)
        .to("[data-pl-inner]", { yPercent: -18, autoAlpha: 0, duration: 0.7, ease: "power3.in" }, 1.35)
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1, ease: "power4.inOut", onComplete: finish }, 1.45);
    },
    { scope: root },
  );

  if (done) return null;

  const word = ["B", "e", "L", "ı", "t"];

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[100] flex items-center justify-center bg-ink"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden="true"
    >
      <div data-pl-inner className="flex flex-col items-center gap-6">
        <div className="relative font-serif text-[clamp(4.5rem,16vw,11rem)] leading-[0.9] tracking-[-0.03em]">
          {/* Unlit layer */}
          <span className="flex overflow-hidden text-[#262422]">
            {word.map((l, i) => (
              <span key={i} data-pl-letter className="inline-block">
                {l}
              </span>
            ))}
          </span>
          {/* Lit layer, revealed by the sweep */}
          <span data-pl-lit className="absolute inset-0 flex overflow-hidden text-bone" style={{ clipPath: "inset(0% 100% 0% 0%)" }}>
            {word.map((l, i) => (
              <span key={i} data-pl-letter className="relative inline-block">
                {l}
                {i === 3 && (
                  <span
                    data-pl-dot
                    className="absolute left-1/2 top-[0.03em] h-[0.17em] w-[0.17em] -translate-x-1/2 rounded-full bg-champagne shadow-[0_0_0.6em_0.12em_rgba(201,180,138,0.8)]"
                  />
                )}
              </span>
            ))}
          </span>
        </div>
        <p data-pl-meta className="text-sm text-ash">
          Entertainment, Mumbai
        </p>
      </div>
    </div>
  );
}
