"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { copy } from "@/content/copy";
import { services } from "@/content/services";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/media";
import { cn } from "@/lib/cn";

export function Services() {
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      const list = listRef.current;
      const preview = previewRef.current;
      if (!list || !preview) return;
      const mm = gsap.matchMedia();
      mm.add(`${MQ.finePointer} and (prefers-reduced-motion: no-preference) and ${MQ.desktop}`, () => {
        const xTo = gsap.quickTo(preview, "x", { duration: 0.8, ease: "power3.out" });
        const yTo = gsap.quickTo(preview, "y", { duration: 0.8, ease: "power3.out" });
        const rTo = gsap.quickTo(preview, "rotation", { duration: 1.2, ease: "power3.out" });
        let lastX = 0;
        const move = (e: PointerEvent) => {
          const r = list.getBoundingClientRect();
          const x = e.clientX - r.left;
          xTo(x);
          yTo(e.clientY - r.top);
          rTo(gsap.utils.clamp(-8, 8, (x - lastX) * 0.4));
          lastX = x;
        };
        list.addEventListener("pointermove", move);
        return () => list.removeEventListener("pointermove", move);
      });
      return () => mm.revert();
    },
    { scope: listRef },
  );

  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-ink pb-[clamp(5rem,3rem+6vw,9.5rem)]">
      <div className="container-x">
        <div className="grid gap-8 border-t border-bone/10 pt-[clamp(3.5rem,2.5rem+4vw,6.5rem)] lg:grid-cols-12">
          <p className="t-small text-ash lg:col-span-3">{copy.services.label}</p>
          <Lines id="services-title" lines={copy.services.headline} className="t-h2 lg:col-span-9" indent="pl-[0.6em]" />
        </div>

        <div ref={listRef} className="relative mt-16 md:mt-24" onPointerLeave={() => setActive(null)}>
        <ul>
          {services.map((s, i) => (
            <li
              key={s.id}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className={cn(
                "group relative grid gap-5 border-t border-bone/10 py-8 transition-opacity duration-700 last:border-b md:py-10 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:py-12",
                active !== null && active !== i && "lg:opacity-30",
              )}
            >
              {/* Inline image for touch and small screens */}
              <div data-reveal="image" className="relative aspect-[16/10] overflow-hidden bg-charcoal lg:hidden">
                <Photo image={s.image} sizes="100vw" />
              </div>

              <span
                className={cn(
                  "font-sans text-sm tabular-nums text-ash transition-colors duration-500 lg:col-span-1",
                  active === i && "text-champagne",
                )}
              >
                {s.number}
              </span>
              <h3
                className={cn(
                  "t-h3 transition-transform duration-700 ease-[var(--ease-expo)] lg:col-span-6",
                  active === i && "lg:translate-x-6",
                )}
              >
                {s.title}
              </h3>
              <p className="max-w-[40ch] text-bone/65 lg:col-span-4 lg:col-start-9">{s.description}</p>
            </li>
          ))}
        </ul>

          {/* Floating preview (desktop pointer only) */}
          <div
            ref={previewRef}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute left-0 top-0 z-10 hidden aspect-[4/5] w-[clamp(14rem,20vw,22rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden transition-[opacity,clip-path] duration-700 ease-[var(--ease-expo)] lg:block",
              active === null ? "opacity-0 [clip-path:inset(50%_0_50%_0)]" : "opacity-100 [clip-path:inset(0_0_0_0)]",
            )}
          >
            {services.map((s, i) => (
              <Image
                key={s.id}
                src={s.image.src}
                alt=""
                fill
                sizes="22vw"
                className={cn(
                  "grade object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-expo)]",
                  active === i ? "scale-100 opacity-100" : "scale-110 opacity-0",
                )}
                style={{ objectPosition: s.image.position }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
