"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, useInView, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Pause, Play } from "lucide-react";

import type { Photo } from "@/content/gallery";

type SlideshowProps = {
  photos: Photo[];
  /** Milliseconds each photograph stays on screen. */
  interval?: number;
  className?: string;
  sizes?: string;
  label: string;
};

/**
 * A continuous, self-running photo slideshow: slow cross-fade with a gentle zoom.
 * Pauses when off screen, when the visitor presses pause, and never runs under reduced motion.
 */
export function Slideshow({ photos, interval = 4200, className = "", sizes = "(min-width: 1024px) 560px, 100vw", label }: SlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const running = !paused && !reduce && inView;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % photos.length), interval);
    return () => window.clearTimeout(id);
  }, [running, index, interval, photos.length]);

  const photo = photos[index];

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={`relative overflow-hidden rounded-[var(--radius-card)] bg-forest-900 ${className}`}
    >
      <AnimatePresence initial={false}>
        <m.div
          key={photo.src}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        >
          <m.div
            className="relative size-full"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: (interval + 1100) / 1000, ease: "linear" }}
          >
            <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
          </m.div>
        </m.div>
      </AnimatePresence>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest-950/70 to-transparent" />

      {/* Progress bars and pause control */}
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-5 sm:p-6">
        <div className="flex flex-1 gap-1.5" aria-hidden="true">
          {photos.map((p, i) => (
            <span key={p.src} className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
              {i < index && <span className="absolute inset-0 bg-white" />}
              {i === index && (
                <m.span
                  key={`${index}-${running}`}
                  className="absolute inset-0 origin-left bg-solar-400"
                  initial={{ scaleX: running ? 0 : 1 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: running ? interval / 1000 : 0, ease: "linear" }}
                />
              )}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-forest-950"
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
        >
          {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
