"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/media";

/**
 * Declarative scroll animation layer.
 *
 * Server components describe motion with data attributes; this one client
 * component wires them up, so sections stay server-rendered and the
 * content is complete and readable without JavaScript or with reduced
 * motion (in which case nothing here runs).
 *
 * One-shot reveals (fire once when visible):
 *   data-reveal="lines"   children [data-line] rise out of their masks
 *   data-reveal="fade"    element rises and fades in
 *   data-reveal="stagger" children [data-reveal-item] fade in one by one
 *   data-reveal="image"   clip-path wipe + inner image settles from a zoom
 *   data-count="14"       number counts up
 *
 * Scroll-linked (desktop pointers only — skipped on touch devices):
 *   data-parallax="0.2"   element drifts vertically while its parent scrolls past
 *   data-progress         scales from 0 to 1 (Y) as its parent scrolls through view
 *   data-progress-x       scales from 0 to 1 (X) as its parent scrolls through view
 *   data-expand           frame opens from an inset window to full bleed
 *   data-drift-x="-8"     element slides in from an x offset (in %) as it enters
 *   data-spin             element turns and grows into place as it enters
 *
 * Reveals use IntersectionObserver to start GSAP tweens: it reports
 * asynchronously, so setting up dozens of them never forces layout.
 *
 * Render it as the last child of a page's root element: it only touches
 * elements inside that parent (hidden, previously visited routes stay in
 * the DOM under React <Activity> and must be left alone).
 */
export function ScrollEffects() {
  const marker = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const scope = marker.current?.parentElement;
    if (!scope) return;
    const q = (sel: string) => Array.from(scope.querySelectorAll<HTMLElement>(sel));
    const mm = gsap.matchMedia();

    // ── One-shot reveals ────────────────────────────────────────────
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const play = new Map<Element, () => void>();
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            io.unobserve(e.target);
            play.get(e.target)?.();
            play.delete(e.target);
          }
        },
        { rootMargin: "0px 0px -10% 0px" },
      );
      const onView = (el: Element, fn: () => void) => {
        play.set(el, fn);
        io.observe(el);
      };

      q("[data-reveal='lines']").forEach((el) => {
        const lines = el.querySelectorAll("[data-line]");
        gsap.set(lines, { yPercent: 115, rotate: 2 });
        onView(el, () => gsap.to(lines, { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.1 }));
      });

      q("[data-reveal='fade']").forEach((el) => {
        gsap.set(el, { y: 36, autoAlpha: 0 });
        onView(el, () => gsap.to(el, { y: 0, autoAlpha: 1, duration: 1.2, delay: Number(el.dataset.delay ?? 0) }));
      });

      q("[data-reveal='stagger']").forEach((el) => {
        const items = el.querySelectorAll("[data-reveal-item]");
        gsap.set(items, { y: 40, autoAlpha: 0 });
        onView(el, () => gsap.to(items, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.09 }));
      });

      q("[data-reveal='image']").forEach((el) => {
        const from = el.dataset.from ?? "bottom";
        const clip =
          from === "left" ? "inset(0% 100% 0% 0%)" : from === "right" ? "inset(0% 0% 0% 100%)" : "inset(100% 0% 0% 0%)";
        const img = el.querySelector("img");
        gsap.set(el, { clipPath: clip });
        if (img) gsap.set(img, { scale: 1.3 });
        onView(el, () => {
          gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power4.inOut" });
          if (img) gsap.to(img, { scale: 1, duration: 2, delay: 0.2 });
        });
      });

      q("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const obj = { v: 0 };
        el.textContent = "0";
        onView(el, () =>
          gsap.to(obj, {
            v: target,
            duration: 2.2,
            ease: "power3.out",
            onUpdate: () => (el.textContent = String(Math.round(obj.v))),
          }),
        );
      });

      return () => io.disconnect();
    });

    // ── Scroll-linked effects: desktop pointers only ─────────────────
    mm.add(`(prefers-reduced-motion: no-preference) and ${MQ.finePointer}`, () => {
      q("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.15;
        gsap.fromTo(
          el,
          { yPercent: -speed * 50 },
          {
            yPercent: speed * 50,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      q("[data-progress]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top 75%", end: "bottom 55%", scrub: true },
          },
        );
      });

      q("[data-progress-x]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top 80%", end: "top 35%", scrub: true },
          },
        );
      });

      q("[data-drift-x]").forEach((el) => {
        gsap.fromTo(
          el,
          { xPercent: Number(el.dataset.driftX) || 0 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "center 55%", scrub: true },
          },
        );
      });

      q("[data-spin]").forEach((el) => {
        gsap.fromTo(
          el,
          { rotate: -90, scale: 0.4 },
          {
            rotate: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "center 55%", scrub: true },
          },
        );
      });

      q("[data-expand]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(14% 9% 14% 9%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 15%", scrub: true },
          },
        );
      });

      // Pinned sections are created by their own components; order triggers by
      // page position so everything below a pin accounts for its spacing.
      ScrollTrigger.sort();
    });

    // Fonts and images settle after first paint; re-measure once, when both have.
    let alive = true;
    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((r) => window.addEventListener("load", () => r(), { once: true }));
    Promise.all([loaded, document.fonts?.ready]).then(() => alive && ScrollTrigger.refresh());

    return () => {
      alive = false;
      mm.revert();
    };
  });

  return <span ref={marker} hidden />;
}
