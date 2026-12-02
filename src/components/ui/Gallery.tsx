"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import type { Img } from "@/content/types";
import { cn } from "@/lib/cn";
import { Photo } from "./Photo";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Asymmetric editorial gallery; each image opens in a full-screen viewer. */
export function Gallery({ images, title, demo }: { images: Img[]; title: string; demo?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastOpened = useRef(0);
  const { lock } = useSmoothScroll();
  const count = images.length;

  const go = useCallback((dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + count) % count)), [count]);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    const isOpen = open !== null;
    lock(isOpen);
    if (!isOpen) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, go, lock]);

  // Return focus to the thumbnail that opened the viewer (only after it was open).
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open !== null) wasOpen.current = true;
    else if (wasOpen.current) {
      wasOpen.current = false;
      triggers.current[lastOpened.current]?.focus({ preventScroll: true });
    }
  }, [open]);

  const swipeStart = useRef<number | null>(null);
  const label = (i: number) => `${demo ? "Demonstration image" : "Image"} ${i + 1} of ${count}: ${images[i].alt}`;

  return (
    <>
      <div className="grid gap-3 md:grid-cols-12 md:gap-4">
        {images.map((img, k) => (
          <figure
            key={img.src + k}
            data-reveal="image"
            className={cn(
              "relative overflow-hidden bg-charcoal",
              k % 3 === 0 && "aspect-[4/3] md:col-span-7",
              k % 3 === 1 && "aspect-[4/5] md:col-span-5 md:mt-24",
              k % 3 === 2 && "aspect-[21/9] md:col-span-10 md:col-start-2",
            )}
          >
            <button
              ref={(el) => {
                triggers.current[k] = el;
              }}
              type="button"
              data-cursor="Open"
              aria-label={`Open ${label(k)}`}
              onClick={() => {
                lastOpened.current = k;
                setOpen(k);
              }}
              className="group absolute inset-0 block"
            >
              <Photo image={img} sizes="(min-width: 768px) 60vw, 100vw" className="group-hover:scale-[1.03] group-hover:[filter:saturate(1)_contrast(1.04)_brightness(1)]" />
              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 text-bone opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 size={15} aria-hidden="true" />
              </span>
            </button>
          </figure>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} gallery`}
            className="fixed inset-0 z-[80] flex flex-col bg-ink/[0.97]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            onPointerDown={(e) => (swipeStart.current = e.clientX)}
            onPointerUp={(e) => {
              if (swipeStart.current === null) return;
              const dx = e.clientX - swipeStart.current;
              swipeStart.current = null;
              if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
            }}
          >
            <div className="container-x flex h-20 shrink-0 items-center justify-between">
              <p className="t-small tabular-nums text-bone/70" aria-live="polite">
                {String(open + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </p>
              <button
                ref={closeBtn}
                type="button"
                onClick={close}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 transition-colors hover:border-bone hover:bg-bone hover:text-ink"
                aria-label="Close gallery"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex-1">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={open}
                  className="absolute inset-x-[clamp(1.25rem,0.5rem+3.2vw,4rem)] inset-y-0"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <Image src={images[open].src} alt={images[open].alt} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="container-x flex shrink-0 items-center justify-between gap-6 py-6">
              <p className="t-small max-w-[60ch] text-bone/70">{images[open].alt}</p>
              {count > 1 && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous image"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 transition-colors hover:border-bone hover:bg-bone hover:text-ink"
                  >
                    <ArrowLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next image"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 transition-colors hover:border-bone hover:bg-bone hover:text-ink"
                  >
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
