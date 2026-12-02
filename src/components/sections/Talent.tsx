"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Lines } from "@/components/ui/Lines";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { copy } from "@/content/copy";
import { talent } from "@/content/talent";
import { talentCategories, type Talent as TalentT, type TalentCategory } from "@/content/types";
import { cn } from "@/lib/cn";

type Filter = "All" | TalentCategory;
const EASE = [0.16, 1, 0.3, 1] as const;

export function Talent() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduced = useReducedMotion();

  const counts = useMemo(() => {
    const c = new Map<Filter, number>([["All", talent.length]]);
    for (const t of talent) c.set(t.category, (c.get(t.category) ?? 0) + 1);
    return c;
  }, []);

  const visible = filter === "All" ? talent : talent.filter((t) => t.category === filter);
  const filters: Filter[] = ["All", ...talentCategories];
  const hasPlaceholders = talent.some((t) => t.placeholder);

  return (
    <section id="talent" aria-labelledby="talent-title" className="relative bg-charcoal py-[clamp(6rem,4rem+8vw,12rem)]">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Lines id="talent-title" lines={copy.talent.headline} className="t-h1 lg:col-span-7" indent="pl-[0.8em]" />
          <div data-reveal="fade" className="lg:col-span-4 lg:col-start-9">
            <p className="t-lead text-bone/70">{copy.talent.body}</p>
            {hasPlaceholders && <p className="mt-4 t-small text-ash">{copy.talent.placeholderNote}</p>}
          </div>
        </div>

        {/* Filters */}
        <div className="mt-14 border-y border-bone/10 md:mt-20">
          <div
            role="group"
            aria-label="Filter talent by category"
            className="-mx-[clamp(1.25rem,0.5rem+3.2vw,4rem)] flex gap-7 overflow-x-auto px-[clamp(1.25rem,0.5rem+3.2vw,4rem)] py-5 [scrollbar-width:none] md:gap-9 [&::-webkit-scrollbar]:hidden"
          >
            {filters.map((f) => {
              const on = filter === f;
              const n = counts.get(f) ?? 0;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative shrink-0 whitespace-nowrap pb-1 text-[0.9375rem] font-medium transition-colors duration-300",
                    on ? "text-bone" : "text-bone/50 hover:text-bone/85",
                  )}
                >
                  {f}
                  <sup className="ml-1 text-[0.65rem] tabular-nums text-ash">{n}</sup>
                  {on && (
                    <motion.span
                      layoutId="talent-filter"
                      className="absolute inset-x-0 -bottom-px h-px bg-champagne"
                      transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} {visible.length === 1 ? "profile" : "profiles"} shown
        </p>

        <LayoutGroup>
          <motion.ul layout className="mt-12 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 md:mt-16 md:grid-cols-3 md:gap-y-14 lg:grid-cols-4 lg:gap-x-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((t, i) => (
                <motion.li
                  key={t.slug}
                  layout={!reduced}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: reduced ? 0 : 0.8, ease: EASE, delay: reduced ? 0 : i * 0.04 }}
                  className={cn(
                    "max-md:[&:nth-child(2n)]:mt-12 md:max-lg:[&:nth-child(3n+2)]:mt-14 lg:[&:nth-child(4n+2)]:mt-20 lg:[&:nth-child(4n+4)]:mt-20",
                  )}
                >
                  <TalentCard t={t} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>

        {visible.length === 0 && (
          <p className="mt-12 max-w-[40ch] text-bone/60">{copy.talent.empty}</p>
        )}
      </div>
    </section>
  );
}

function TalentCard({ t }: { t: TalentT }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[3/4] overflow-hidden bg-ink">
        <Image
          src={t.image.src}
          alt={t.placeholder ? `Placeholder image: ${t.image.alt}` : t.image.alt}
          fill
          sizes="(min-width: 1024px) 23vw, (min-width: 768px) 31vw, (min-width: 480px) 48vw, 100vw"
          className="grade object-cover group-hover:scale-[1.06] group-hover:[filter:saturate(1)_contrast(1.04)_brightness(1)]"
          style={{ objectPosition: t.image.position }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_8_8/0.7),transparent_45%)] opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
        {t.placeholder && <PlaceholderTag className="absolute left-3 top-3" />}
        <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-bone text-ink opacity-0 transition-all duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
        </span>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3 sm:mt-5">
        <div>
          <p className="t-small text-champagne">{t.category}</p>
          <h3 className="mt-1 font-serif text-[1.3rem] leading-tight tracking-[-0.015em] sm:text-[1.625rem]">
            <Link
              href={`/talent/${t.slug}`}
              data-cursor="View"
              className="after:absolute after:inset-0 after:content-['']"
            >
              {t.name}
              <span className="sr-only">{t.placeholder ? " (placeholder profile)" : ""}, view profile</span>
            </Link>
          </h3>
        </div>
        {t.instagram && (
          <a
            href={t.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 mt-1 text-bone/60 transition-colors hover:text-champagne"
            aria-label={`${t.name} on Instagram`}
          >
            <InstagramIcon />
          </a>
        )}
      </div>
      <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-bone/55 sm:text-[0.9375rem]">{t.summary}</p>
    </article>
  );
}
