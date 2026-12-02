"use client";

import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import { useIntro } from "@/components/motion/IntroProvider";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/media";

const { hero } = copy;

/** Editorial staircase: each headline line is set in from the margin by a different amount. */
const lineIndent = [
  "",
  "pl-[0.9em] sm:pl-[1.5em]",
  "pl-[0.3em] sm:pl-[0.55em]",
];

/**
 * "Be lit": the photograph waits in darkness and a spotlight — following
 * the visitor's cursor on desktop — brings it to full colour.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { ready } = useIntro();

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !ready) return;
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          fine: MQ.finePointer,
          reduced: MQ.reduced,
        },
        (ctx) => {
          const { motion, fine } = ctx.conditions as {
            motion: boolean;
            fine: boolean;
          };
          // The spotlight's size is fixed; it is "switched on" with opacity, which
          // the compositor animates without repainting the photograph each frame.
          const spot = { x: 58, y: 40, r: fine ? 30 : 46 };
          const paint = () => {
            el.style.setProperty("--x", `${spot.x}%`);
            el.style.setProperty("--y", `${spot.y}%`);
            el.style.setProperty("--r", `${spot.r}vmax`);
          };
          paint();

          if (!motion) {
            gsap.set("[data-hero], [data-hero-lit]", { autoAlpha: 1 });
            el.querySelector<HTMLVideoElement>("[data-hero-video]")?.pause();
            return;
          }

          // ── Entrance ───────────────────────────────────────────────
          // SplitText labels the heading itself and hides the split pieces from
          // assistive tech, so the title is still read as one phrase.
          // Desktop animates characters; phones animate whole words (far fewer elements per frame).
          const split = SplitText.create("#hero-title", {
            type: fine ? "words,chars" : "words",
          });
          gsap.set("[data-hero]", { autoAlpha: 1 });

          const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
          if (fine) {
            // Desktop: the frame opens from a window to full bleed.
            tl.fromTo(
              "[data-hero-media]",
              { clipPath: "inset(18% 22% 18% 22%)", scale: 1.28 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1.06,
                duration: 2.2,
                ease: "power4.inOut",
              },
              0,
            );
          } else {
            // Touch: a transform-only settle, cheap on phones.
            tl.fromTo(
              "[data-hero-media]",
              { scale: 1.18 },
              { scale: 1.04, duration: 2.2, ease: "power3.out" },
              0,
            );
          }
          tl.to(
            "[data-hero-lit]",
            { autoAlpha: 1, duration: 1.8, ease: "power2.inOut" },
            0.7,
          )
            .from(
              fine ? split.chars : split.words,
              {
                yPercent: 118,
                rotate: 4,
                duration: 1.4,
                stagger: fine ? 0.028 : 0.09,
              },
              0.75,
            )
            .from(
              "[data-hero-fade]",
              { y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.08 },
              1.2,
            )
            .from(
              "[data-hero-rule]",
              {
                scaleX: 0,
                transformOrigin: "0 50%",
                duration: 1.6,
                ease: "power3.inOut",
              },
              1.05,
            );

          // ── Desktop: spotlight follows the cursor, image counter-drifts ──
          if (fine) {
            const sx = gsap.quickTo(spot, "x", {
              duration: 1.1,
              ease: "power3.out",
              onUpdate: paint,
            });
            const sy = gsap.quickTo(spot, "y", {
              duration: 1.1,
              ease: "power3.out",
              onUpdate: paint,
            });
            const mx = gsap.quickTo("[data-hero-parallax]", "x", {
              duration: 1.6,
              ease: "power3.out",
            });
            const my = gsap.quickTo("[data-hero-parallax]", "y", {
              duration: 1.6,
              ease: "power3.out",
            });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              const px = (e.clientX - r.left) / r.width;
              const py = (e.clientY - r.top) / r.height;
              sx(px * 100);
              sy(py * 100);
              mx((0.5 - px) * 28);
              my((0.5 - py) * 18);
            };
            const leave = () => {
              sx(58);
              sy(40);
              mx(0);
              my(0);
            };
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", leave);
            ctx.add(() => () => {
              el.removeEventListener("pointermove", move);
              el.removeEventListener("pointerleave", leave);
            });
          }

          // ── Scroll away (desktop): content lifts, image sinks, light dims ──
          if (!fine) return () => split.revert();
          gsap
            .timeline({
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            })
            .to("[data-hero-media]", { yPercent: 18, ease: "none" }, 0)
            .to(
              "[data-hero-content]",
              { yPercent: -18, autoAlpha: 0, ease: "none" },
              0,
            )
            .to("[data-hero-dim]", { opacity: 0.7, ease: "none" }, 0);

          return () => split.revert();
        },
      );

      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="spotlight-host relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Photography: a dim, desaturated base with a full-colour layer revealed by the spotlight.
          With a background film configured, the film plays under a moving vignette instead. */}
      <div data-hero-media className="absolute inset-0 will-change-transform">
        {hero.video ? (
          <div data-hero-parallax className="absolute -inset-[3%]">
            <video
              data-hero-video
              className="absolute inset-0 h-full w-full object-cover brightness-[0.62] saturate-[0.85]"
              src={hero.video}
              poster={hero.image.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
            <div
              data-hero-lit
              className="absolute inset-0 bg-[radial-gradient(circle_var(--r)_at_var(--x)_var(--y),transparent_0%,rgb(8_8_8/0.35)_45%,rgb(8_8_8/0.8)_100%)]"
            />
          </div>
        ) : (
          <div data-hero-parallax className="absolute -inset-[3%]">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover brightness-[0.32] grayscale-[0.7]"
              style={{ objectPosition: hero.image.position }}
            />
            <div data-hero-lit className="spotlight absolute inset-0">
              <Image
                src={hero.image.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover saturate-[0.9] sepia-[0.12]"
                style={{ objectPosition: hero.image.position }}
              />
            </div>
          </div>
        )}
      </div>
      <div
        data-hero-dim
        className="pointer-events-none absolute inset-0 bg-ink opacity-0"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(8_8_8/0.55)_0%,transparent_22%,transparent_45%,rgb(8_8_8/0.85)_82%,#080808_100%)]" />
      {/* A soft wash behind the headline so it holds against bright stage light */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(8_8_8/0.6)_0%,rgb(8_8_8/0.25)_45%,transparent_70%)]" />

      <div
        data-hero-content
        className="container-x relative flex flex-1 flex-col pb-8 pt-24 md:pb-10 lg:pt-28 short:pb-6 short:pt-20"
      >
        {/* Top row sits in the normal flow, so the headline can never ride up over it */}
        <div data-hero>
          <div className="flex items-start justify-between gap-6 t-small text-bone/70">
            <p data-hero-fade className="flex items-center gap-2.5">
              <span
                className="h-1.5 w-1.5 rounded-full bg-champagne shadow-[0_0_10px_2px_rgba(201,180,138,0.6)]"
                aria-hidden="true"
              />
              {site.location.label}
            </p>
            <p data-hero-fade className="max-w-[12rem] text-right">
              {hero.credibility}
            </p>
          </div>
        </div>

        <h1 id="hero-title" data-hero className="t-display t-hero mt-auto pt-10 short:pt-6">
          {hero.headline.map((line, i) => (
            <span key={line} className="line-mask block">
              <span className={`block ${lineIndent[i] ?? ""}`}>{line}</span>
            </span>
          ))}
        </h1>

        <div
          data-hero
          data-hero-rule
          className="mt-8 h-px w-full bg-bone/15 md:mt-12 short:md:mt-6"
        />

        <div
          data-hero
          className="mt-6 grid gap-7 md:mt-8 md:grid-cols-12 md:items-end md:gap-8 short:md:mt-5"
        >
          <p
            data-hero-fade
            className="t-lead max-w-[34ch] text-bone/80 md:col-span-6 lg:col-span-5"
          >
            {hero.description}
          </p>
          <div
            data-hero-fade
            className="flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end lg:col-span-5 lg:col-start-8"
          >
            <ButtonLink
              href={hero.primaryCta.href}
              inquiry={hero.primaryCta.inquiry}
            >
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
          <div
            data-hero-fade
            className="hidden justify-end lg:col-span-2 lg:flex"
          >
            <SmartLink
              href="/#about"
              className="group flex items-center gap-3 t-small text-bone/60 hover:text-bone"
              aria-label="Scroll to the next section"
            >
              Scroll
              <span className="relative block h-12 w-px overflow-hidden bg-bone/15">
                <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-champagne" />
              </span>
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}
