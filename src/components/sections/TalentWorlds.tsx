"use client";

import { useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { talentWorlds } from "@/content/talent";
import { cn } from "@/lib/cn";

/**
 * Editorial introduction to the six worlds of talent BeLit works across.
 * Desktop: tall panels that open up on hover or keyboard focus.
 * Touch: a swipeable row with every panel's text visible.
 */
export function TalentWorlds() {
  const [active, setActive] = useState(0);

  return (
    <ul
      className="-mx-[clamp(1.25rem,0.5rem+3.2vw,4rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[clamp(1.25rem,0.5rem+3.2vw,4rem)] pb-2 [scrollbar-width:none] lg:mx-0 lg:h-[min(74vh,720px)] lg:snap-none lg:gap-2 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {talentWorlds.map((w, i) => {
        const on = active === i;
        const id = `world-${i}`;
        return (
          <li
            key={w.category}
            className={cn(
              "relative w-[78vw] max-w-[22rem] shrink-0 snap-start overflow-hidden bg-ink transition-[flex-grow] duration-700 ease-[var(--ease-expo)] lg:w-auto lg:max-w-none lg:shrink",
              on ? "lg:flex-[3.6]" : "lg:flex-1",
            )}
            onMouseEnter={() => setActive(i)}
          >
            <article
              tabIndex={0}
              aria-labelledby={id}
              onFocus={() => setActive(i)}
              className="group relative block aspect-[3/4] h-full outline-none focus-visible:outline-1 focus-visible:-outline-offset-4 focus-visible:outline-champagne lg:aspect-auto"
            >
              <div className={cn("absolute inset-0 transition-transform duration-[1400ms] ease-[var(--ease-expo)]", on ? "lg:scale-100" : "lg:scale-110")}>
                <Photo image={w.image} sizes="(min-width: 1024px) 45vw, 78vw" className={cn(on && "lg:[filter:saturate(0.95)_contrast(1.05)_brightness(0.95)]")} />
              </div>
              <div
                className={cn(
                  "absolute inset-0 bg-[linear-gradient(to_top,rgb(8_8_8/0.92)_0%,rgb(8_8_8/0.35)_55%,rgb(8_8_8/0.15)_100%)] transition-opacity duration-700",
                  on ? "lg:opacity-100" : "lg:opacity-80",
                )}
              />

              {/* Collapsed (desktop): the category reads vertically up the panel */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute bottom-6 left-1/2 hidden -translate-x-1/2 rotate-180 whitespace-nowrap font-serif text-[1.5rem] tracking-[-0.01em] text-bone/90 transition-opacity duration-500 [writing-mode:vertical-rl] lg:block",
                  on ? "lg:opacity-0" : "lg:opacity-100",
                )}
              >
                {w.category}
              </span>

              {/* Open: heading and introduction */}
              <div
                className={cn(
                  "absolute inset-x-0 bottom-0 p-6 transition-[opacity,transform] duration-700 ease-[var(--ease-expo)] md:p-8",
                  on ? "lg:translate-y-0 lg:opacity-100 lg:delay-200" : "lg:translate-y-4 lg:opacity-0",
                )}
              >
                <h3 id={id} className="font-serif text-[clamp(1.75rem,1.4rem+1.4vw,2.75rem)] leading-[1.02] tracking-[-0.02em]">
                  {w.category}
                </h3>
                <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-relaxed text-bone/75">{w.intro}</p>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
