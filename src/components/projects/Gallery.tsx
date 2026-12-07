"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import * as m from "motion/react-m";
import { Expand } from "lucide-react";

import { galleryCategories, galleryOrder, type PhotoCategory } from "@/content/gallery";
import { FilterTabs } from "./FilterTabs";
import { Lightbox } from "./Lightbox";

/** Masonry gallery: every photograph keeps its own proportions, nothing is cropped. */
export function Gallery() {
  const [filter, setFilter] = useState<"all" | PhotoCategory>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const shown = galleryOrder.filter((p) => filter === "all" || p.category === filter);

  const close = useCallback(() => setOpenIndex(null), []);

  return (
    <div>
      <FilterTabs
        dark
        label="Filter installation photographs"
        options={galleryCategories.map((c) => ({ id: c.id, label: c.label }))}
        value={filter}
        onChange={(v) => {
          setFilter(v as "all" | PhotoCategory);
          setOpenIndex(null);
        }}
      />
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} photographs
      </p>

      <m.ul
        key={filter}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 columns-2 gap-3 md:columns-3 lg:columns-4 lg:gap-4"
      >
        {shown.map((photo, i) => (
          <li key={photo.src} className="mb-3 break-inside-avoid lg:mb-4">
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="group relative block w-full overflow-hidden rounded-[12px] bg-forest-800 text-left"
              aria-label={`View larger: ${photo.title}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 320px, (min-width: 768px) 33vw, 50vw"
                className="block h-auto w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-3 p-4 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              >
                <span className="text-[0.95rem] font-semibold leading-tight">{photo.title}</span>
                <Expand className="size-4 shrink-0" />
              </span>
            </button>
          </li>
        ))}
      </m.ul>

      <Lightbox photos={shown} index={openIndex} onClose={close} onIndex={setOpenIndex} />
    </div>
  );
}
