"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Lines } from "@/components/ui/Lines";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { copy } from "@/content/copy";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MQ, useMediaQuery } from "@/lib/media";
import { cn } from "@/lib/cn";

/** Art direction for the horizontal reel: frame height, ratio and vertical placement. */
const reel = [
  { h: "h-[54vh]", ratio: "aspect-[3/2]", place: "self-start mt-[16vh]" },
  { h: "h-[64vh]", ratio: "aspect-[2/3]", place: "self-end mb-[6vh]" },
  { h: "h-[46vh]", ratio: "aspect-[3/2]", place: "self-center" },
  { h: "h-[60vh]", ratio: "aspect-[3/4]", place: "self-start mt-[12vh]" },
  { h: "h-[50vh]", ratio: "aspect-[3/2]", place: "self-end mb-[10vh]" },
  { h: "h-[56vh]", ratio: "aspect-[4/3]", place: "self-center" },
];

/** Art direction for the vertical stack (touch, small screens, reduced motion). */
const stack = [
  { ratio: "aspect-[4/3]", place: "md:w-[78%]" },
  { ratio: "aspect-[4/5]", place: "md:ml-auto md:w-[56%]" },
  { ratio: "aspect-[16/10]", place: "md:w-[70%] md:ml-[10%]" },
  { ratio: "aspect-[4/5]", place: "md:w-[52%]" },
  { ratio: "aspect-[3/2]", place: "md:ml-auto md:w-[74%]" },
  { ratio: "aspect-[4/3]", place: "md:w-[64%] md:ml-[18%]" },
];

export function Work() {
  const desktop = useMediaQuery(MQ.desktop);
  const reduced = useMediaQuery(MQ.reduced);
  const horizontal = desktop && !reduced;

  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!horizontal || !pin || !track) return;

      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-reel-img]", pin).forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -7 },
          {
            xPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });

      gsap.fromTo(
        "[data-reel-progress]",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${distance()}`, scrub: true } },
      );

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { dependencies: [horizontal], scope: pinRef, revertOnUpdate: true },
  );

  const hasPlaceholders = projects.some((p) => p.placeholder);

  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-ink">
      <div ref={pinRef} className={cn("relative", horizontal ? "h-screen overflow-hidden" : "py-[clamp(6rem,4rem+8vw,12rem)]")}>
        <div
          ref={trackRef}
          className={cn(
            horizontal
              ? "flex h-full w-max items-stretch gap-[6vw] pl-[clamp(1.25rem,0.5rem+3.2vw,4rem)] pr-[8vw] will-change-transform"
              : "container-x flex flex-col gap-20 md:gap-28",
          )}
        >
          {/* Opening panel */}
          <div className={cn("flex flex-col justify-center", horizontal ? "w-[34vw] shrink-0" : "max-w-3xl")}>
            <Lines id="work-title" lines={copy.work.headline} className="t-h1" indent="pl-[0.8em]" />
            <p className="t-lead mt-8 max-w-[36ch] text-bone/70">{copy.work.body}</p>
            {hasPlaceholders && <p className="mt-4 max-w-[40ch] t-small text-ash">{copy.work.placeholderNote}</p>}
            {horizontal && (
              <p className="mt-12 flex items-center gap-3 t-small text-bone/55" aria-hidden="true">
                <span className="h-px w-10 bg-bone/30" />
                Keep scrolling
              </p>
            )}
          </div>

          {projects.map((p, i) => (
            <ProjectFrame key={p.slug} p={p} i={i} horizontal={horizontal} />
          ))}

          {/* Closing panel */}
          <div className={cn("flex flex-col justify-center", horizontal ? "w-[30vw] shrink-0" : "border-t border-bone/10 pt-14")}>
            <p className="t-h3 max-w-[16ch]">Your project could be the next one here.</p>
            <div className="mt-8">
              <ButtonLink href="/#contact">Start a Conversation</ButtonLink>
            </div>
          </div>
        </div>

        {horizontal && (
          <div className="absolute inset-x-[clamp(1.25rem,0.5rem+3.2vw,4rem)] bottom-8 h-px bg-bone/10" aria-hidden="true">
            <div data-reel-progress className="h-full origin-left bg-champagne" />
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectFrame({ p, i, horizontal }: { p: Project; i: number; horizontal: boolean }) {
  const r = reel[i % reel.length];
  const s = stack[i % stack.length];
  const index = String(i + 1).padStart(2, "0");

  return (
    <article className={cn("group relative shrink-0", horizontal ? cn("flex flex-col", r.place) : s.place)}>
      <div
        data-reveal={horizontal ? undefined : "image"}
        className={cn("relative overflow-hidden bg-charcoal", horizontal ? cn(r.h, r.ratio) : s.ratio)}
      >
        <div data-reel-img className={cn("absolute inset-y-0", horizontal ? "-inset-x-[9%]" : "inset-x-0")}>
          <Image
            src={p.hero.src}
            alt={p.placeholder ? `Placeholder image: ${p.hero.alt}` : p.hero.alt}
            fill
            sizes={horizontal ? "60vw" : "(min-width: 768px) 78vw, 100vw"}
            className="grade object-cover group-hover:scale-[1.04] group-hover:[filter:saturate(1)_contrast(1.04)_brightness(1)]"
            style={{ objectPosition: p.hero.position }}
          />
        </div>
        {p.placeholder && <PlaceholderTag className="absolute left-3 top-3" />}
      </div>

      <div className="mt-5 flex items-start gap-5">
        <span className="pt-1.5 font-sans text-xs tabular-nums text-ash">{index}</span>
        <div>
          <h3 className="font-serif text-[clamp(1.5rem,1.2rem+1vw,2.25rem)] leading-tight tracking-[-0.02em]">
            <Link href={`/work/${p.slug}`} data-cursor="View" className="after:absolute after:inset-0 after:content-['']">
              {p.title}
            </Link>
          </h3>
          <p className="mt-1 t-small text-bone/55">
            {p.category}
            <span className="mx-2 text-bone/55" aria-hidden="true">/</span>
            {p.year}
          </p>
        </div>
      </div>
    </article>
  );
}
