"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import { ButtonLink } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import { Wordmark } from "@/components/ui/Wordmark";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/cn";

const EASE = [0.76, 0, 0.24, 1] as const;

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("top");
  const { lock } = useSmoothScroll();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Always visible: transparent over the hero, a solid bar once the page scrolls.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 40));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Highlight the section currently in view (homepage only).
  useEffect(() => {
    if (!isHome) return;
    // Watch every homepage section, so reading one that isn't in the menu
    // (e.g. Live, Instagram) clears the highlight instead of leaving a stale one.
    const sections = Array.from(document.querySelectorAll<HTMLElement>("#main section[id]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isHome]);

  // Menu: lock scroll, close on Escape, restore focus.
  useEffect(() => {
    lock(open);
    if (!open) return;
    const toggle = toggleRef.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open, lock]);

  // Close the menu if the viewport grows past the mobile layout.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mql.matches && setOpen(false);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  const solid = scrolled && !open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] transition-[background-color,border-color,backdrop-filter] duration-700 ease-[var(--ease-expo)]",
          solid ? "border-b border-bone/[0.07] bg-ink/75 backdrop-blur-xl" : "border-b border-transparent",
        )}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <SmartLink href="/#top" className="text-[1.7rem] lg:text-[1.85rem]" onNavigate={() => setOpen(false)}>
            <Wordmark />
          </SmartLink>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => (
                <li key={item.id}>
                  <SmartLink
                    href={item.href}
                    aria-current={isHome && active === item.id ? "true" : undefined}
                    className="link-line pb-1 text-[0.9375rem] font-medium text-bone/75 transition-colors duration-300 hover:text-bone aria-[current=true]:text-bone"
                  >
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ButtonLink href="/#contact" variant="outline" className="h-11 px-5 text-[0.875rem]">
                Let&apos;s Collaborate
              </ButtonLink>
            </div>
            <button
              ref={toggleRef}
              type="button"
              className="relative flex h-11 items-center gap-3 pl-3 text-[0.9375rem] font-medium lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-5 overflow-hidden">
                <span className={cn("block transition-transform duration-500 ease-[var(--ease-expo)]", open && "-translate-y-full")}>
                  <span className="block leading-5">Menu</span>
                  <span className="block leading-5">Close</span>
                </span>
              </span>
              <span className="relative block h-3 w-6" aria-hidden="true">
                <span className={cn("absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-expo)]", open && "translate-y-1.5 rotate-45")} />
                <span className={cn("absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-expo)]", open && "-translate-y-1.5 -rotate-45")} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-50 flex flex-col bg-charcoal pt-[4.5rem] lg:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <li key={item.id} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "110%" }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.05 }}
                    >
                      <SmartLink
                        href={item.href}
                        onNavigate={() => setOpen(false)}
                        className="flex items-baseline gap-4 py-1 font-serif text-[clamp(2.5rem,11vw,4.5rem)] leading-[1.05] tracking-[-0.02em]"
                        autoFocus={i === 0}
                      >
                        <span className="font-sans text-xs text-ash tabular-nums">0{i + 1}</span>
                        {item.label}
                      </SmartLink>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="container-x flex flex-wrap items-end justify-between gap-6 border-t border-bone/10 py-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <div className="t-small text-ash">
                <p>{site.location.label}</p>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="text-bone">
                  {site.instagram.handle}
                </a>
              </div>
              <ButtonLink href="/#contact" variant="solid" onNavigate={() => setOpen(false)}>
                Let&apos;s Collaborate
              </ButtonLink>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
