"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Lines } from "@/components/ui/Lines";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { SmartLink } from "@/components/ui/SmartLink";
import { copy } from "@/content/copy";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/media";

/**
 * Selected work as a stack of case-study cards. On desktop each card pins
 * (CSS sticky — no scroll-jacking) and the next one slides over it while
 * the previous recedes. Touch devices get a plain vertical sequence.
 */
export function Work() {
  const listRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(prefers-reduced-motion: no-preference) and ${MQ.finePointer} and ${MQ.desktop}`, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-stack-item]", listRef.current);
        items.forEach((item, i) => {
          const img = item.querySelector("[data-stack-img]");
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.2 },
              { scale: 1, ease: "none", scrollTrigger: { trigger: item, start: "top bottom", end: "top 20%", scrub: true } },
            );
          }
          const next = items[i + 1];
          if (!next) return;
          const recede = { trigger: next, start: "top bottom", end: "top 15%", scrub: true };
          gsap.to(item.querySelector("[data-stack-card]"), { scale: 0.92, ease: "none", scrollTrigger: recede });
          gsap.to(item.querySelector("[data-stack-shade]"), { opacity: 0.7, ease: "none", scrollTrigger: recede });
        });
      });
      return () => mm.revert();
    },
    { scope: listRef },
  );

  const hasPlaceholders = projects.some((p) => p.placeholder);

  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-ink py-[clamp(5rem,3rem+6vw,9.5rem)]">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <p className="t-small text-ash lg:col-span-3">{copy.work.label}</p>
          <div className="lg:col-span-9">
            <Lines id="work-title" lines={copy.work.headline} className="t-display" indent="pl-[0.8em]" />
            <div data-reveal="fade" className="mt-10 grid gap-4 md:grid-cols-9">
              <p className="t-lead max-w-[38ch] text-bone/75 md:col-span-5">{copy.work.body}</p>
              {hasPlaceholders && <p className="t-small max-w-[40ch] text-ash md:col-span-4">{copy.work.placeholderNote}</p>}
            </div>
          </div>
        </div>

        <ol ref={listRef} className="mt-16 space-y-20 md:mt-24 lg:space-y-0">
          {projects.map((p, i) => (
            <li key={p.slug} data-stack-item className="lg:sticky lg:top-24 lg:h-[calc(100svh-8rem)] lg:max-h-[860px] lg:min-h-[540px] lg:pb-10">
              <ProjectCard p={p} index={i} total={projects.length} />
            </li>
          ))}
        </ol>

        <div className="mt-20 flex flex-col gap-8 border-t border-bone/10 pt-12 md:mt-28 md:flex-row md:items-end md:justify-between">
          <p className="t-h3 max-w-[18ch]">Your project could be the next one here.</p>
          <ButtonLink href="/#contact">Start a Conversation</ButtonLink>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, index, total }: { p: Project; index: number; total: number }) {
  const n = (v: number) => String(v).padStart(2, "0");
  return (
    <article
      data-stack-card
      className="group relative grid h-full origin-top gap-6 border-t border-bone/15 bg-ink pt-6 lg:grid-cols-12 lg:gap-10 lg:pt-8"
    >
      <div data-reveal="image" className="relative aspect-[4/3] overflow-hidden bg-charcoal lg:col-span-7 lg:aspect-auto lg:h-full">
        <div data-stack-img className="absolute inset-0">
          <Image
            src={p.hero.src}
            alt={p.placeholder ? `Demonstration image: ${p.hero.alt}` : p.hero.alt}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="grade object-cover group-hover:[filter:saturate(1)_contrast(1.04)_brightness(1)]"
            style={{ objectPosition: p.hero.position }}
          />
        </div>
        {p.placeholder && <PlaceholderTag className="absolute left-3 top-3">Demonstration</PlaceholderTag>}
      </div>

      <div className="flex flex-col lg:col-span-5 lg:py-2">
        <p className="font-sans text-xs tabular-nums text-ash">
          {n(index + 1)} <span className="text-bone/55">/ {n(total)}</span>
        </p>
        <p className="mt-6 t-small text-champagne lg:mt-auto">{p.category}</p>
        <h3 className="t-h2 mt-2">
          <SmartLink href={`/work/${p.slug}`} data-cursor="View" className="after:absolute after:inset-0 after:content-['']">
            {p.title}
          </SmartLink>
        </h3>
        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-bone/10 pt-5 text-[0.9375rem]">
          <div>
            <dt className="t-small text-ash">Brand / artist</dt>
            <dd className="mt-1 text-bone/85">{p.client}</dd>
          </div>
          <div>
            <dt className="t-small text-ash">Year</dt>
            <dd className="mt-1 text-bone/85">{p.year}</dd>
          </div>
        </dl>
        <p className="mt-6 max-w-[38ch] text-bone/70">{p.summary}</p>
        <p className="mt-8 flex items-center gap-2 text-[0.9375rem] font-semibold lg:mb-auto">
          <span className="link-line pb-0.5 group-hover:[background-size:100%_1px]">View case study</span>
          <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </p>
      </div>

      <div data-stack-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
    </article>
  );
}
