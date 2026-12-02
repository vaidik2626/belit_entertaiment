"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import { cn } from "@/lib/cn";

const R = 23;
const CIRC = 2 * Math.PI * R;

/**
 * Floating "back to top" control. Appears once the visitor has scrolled past
 * the first screen and steps aside over the footer (which has its own link);
 * its ring fills with scroll progress. Uses the shared
 * smooth-scroll API, so it glides with Lenis on desktop and falls back to
 * native scrolling on touch / reduced motion.
 */
export function ScrollToTop() {
  const [pastFold, setPastFold] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const visible = pastFold && !footerInView;
  const ring = useRef<SVGCircleElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, y / max) : 0;
      // Written straight to the DOM: no React render per scroll frame.
      ring.current?.setAttribute("stroke-dashoffset", String(CIRC * (1 - progress)));
      setPastFold(y > window.innerHeight * 0.9);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // The footer has its own "Back to top" link and a CTA in this corner: step aside there.
  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => setFooterInView(e.isIntersecting), { rootMargin: "0px 0px -80px 0px" });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  const toTop = () => {
    scrollTo(0);
    // The button hides once at the top; hand keyboard focus to the page start.
    const main = document.getElementById("main");
    if (main) {
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
    }
  };

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 transition-[opacity,transform] duration-500 ease-[var(--ease-expo)] motion-reduce:transition-opacity md:bottom-8 md:right-8",
        visible ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-90 opacity-0",
      )}
    >
      <Magnetic strength={0.25}>
        <button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          className="group relative flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border border-bone/15 bg-ink/70 text-bone backdrop-blur-md transition-colors duration-500 hover:border-bone hover:bg-bone hover:text-ink"
        >
          {/* Scroll progress ring */}
          <svg className="pointer-events-none absolute inset-0 -rotate-90" viewBox="0 0 52 52" aria-hidden="true">
            <circle
              ref={ring}
              cx="26"
              cy="26"
              r={R}
              fill="none"
              stroke="var(--color-champagne)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC}
              className="transition-opacity duration-500 group-hover:opacity-0"
            />
          </svg>
          {/* Arrow rolls up and back in on hover */}
          <span data-magnetic-inner className="relative block h-[18px] w-[18px] overflow-hidden" aria-hidden="true">
            <span className="relative block transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-full motion-reduce:transition-none">
              <ArrowUp size={18} strokeWidth={1.6} className="block" />
              <ArrowUp size={18} strokeWidth={1.6} className="absolute left-0 top-full block" />
            </span>
          </span>
        </button>
      </Magnetic>
    </div>
  );
}
