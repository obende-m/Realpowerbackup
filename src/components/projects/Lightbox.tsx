"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { Photo } from "@/content/gallery";

type LightboxProps = {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
};

/** Full-screen photo viewer: arrow keys, swipe, Escape to close, focus kept inside. */
export function Lightbox({ photos, index, onClose, onIndex }: LightboxProps) {
  const open = index !== null && photos[index] !== undefined;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const go = (dir: 1 | -1) => {
    if (index === null) return;
    onIndex((index + dir + photos.length) % photos.length);
  };
  const goRef = useRef(go);
  useEffect(() => {
    goRef.current = go;
  });

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") goRef.current(1);
      else if (e.key === "ArrowLeft") goRef.current(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button")).filter(
          (el) => el.offsetParent !== null,
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      returnFocus.current?.focus();
    };
  }, [open, onClose]);

  const photo = open ? photos[index] : null;

  return (
    <AnimatePresence>
      {photo && index !== null && (
        <m.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph ${index + 1} of ${photos.length}: ${photo.title}`}
          className="fixed inset-0 z-[80] flex flex-col bg-forest-950/96 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 text-white sm:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/60">
              {photo.category === "rooftop" ? "Rooftop solar array" : "Inverter & battery system"}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-forest-950"
              aria-label="Close photograph viewer"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <AnimatePresence initial={false} mode="popLayout">
              <m.div
                key={photo.src}
                className="absolute inset-y-0 left-4 right-4 sm:left-24 sm:right-24"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1);
                  else if (info.offset.x > 70) go(-1);
                }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="100vw"
                  quality={85}
                  className="pointer-events-none select-none object-contain"
                  draggable={false}
                />
              </m.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-forest-950 sm:left-6 sm:inline-flex"
              aria-label="Previous photograph"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-forest-950 sm:right-6 sm:inline-flex"
              aria-label="Next photograph"
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-5 text-white sm:px-8">
            <div>
              <p className="text-lg font-semibold">{photo.title}</p>
              <p className="mt-0.5 max-w-2xl text-sm text-white/65">{photo.alt}</p>
            </div>
            <div className="flex gap-2 sm:hidden">
              <button
                type="button"
                onClick={() => go(-1)}
                className="inline-flex size-11 items-center justify-center rounded-full bg-white/10"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="inline-flex size-11 items-center justify-center rounded-full bg-white/10"
                aria-label="Next photograph"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
