"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { Wordmark } from "@/components/ui/Wordmark";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/media";

type TransitionApi = { navigate: (href: string) => void };
const TransitionContext = createContext<TransitionApi>({ navigate: () => {} });
export const usePageTransition = () => useContext(TransitionContext);

/**
 * Route transitions: a curtain rises over the page, the route changes
 * underneath it, and the curtain lifts away on the new page. Browser
 * back/forward and reduced-motion visitors navigate instantly.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const covering = useRef(false);
  const failsafe = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const reveal = useCallback(() => {
    const el = curtain.current;
    clearTimeout(failsafe.current);
    if (!el || !covering.current) return;
    gsap.to(el, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.85,
      delay: 0.12,
      ease: "power4.inOut",
      onComplete: () => {
        covering.current = false;
        gsap.set(el, { visibility: "hidden" });
      },
    });
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const el = curtain.current;
      if (!el || covering.current || prefersReducedMotion()) {
        router.push(href);
        return;
      }
      covering.current = true;
      gsap.killTweensOf(el);
      gsap.set(el, { visibility: "visible" });
      gsap.fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.6,
          ease: "power4.inOut",
          onComplete: () => router.push(href),
        },
      );
      // Never leave the visitor behind a curtain if a navigation stalls.
      failsafe.current = setTimeout(reveal, 5000);
    },
    [router, reveal],
  );

  // New route rendered under the curtain: lift it.
  useEffect(() => {
    if (!covering.current) return;
    const id = requestAnimationFrame(reveal);
    return () => cancelAnimationFrame(id);
  }, [pathname, reveal]);

  useEffect(() => () => clearTimeout(failsafe.current), []);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div
        ref={curtain}
        aria-hidden="true"
        className="invisible fixed inset-0 z-[95] flex items-center justify-center bg-charcoal"
        style={{ clipPath: "inset(100% 0% 0% 0%)" }}
      >
        <Wordmark className="text-[2.25rem]" withDescriptor={false} />
      </div>
    </TransitionContext.Provider>
  );
}
