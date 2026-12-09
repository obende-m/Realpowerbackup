"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import * as m from "motion/react-m";
import { Expand } from "lucide-react";

import { galleryCategories, galleryOrder, type PhotoCategory } from "@/content/gallery";
import { FilterTabs } from "./FilterTabs";
import { Lightbox } from "./Lightbox";

/**
 * Gallery wall: a flush grid on one tile proportion, led by a double-width
 * opener. Thumbnails are cropped to hold the grid; the lightbox shows each
 * photograph whole.
 */
export function Gallery() {
  const [filter, setFilter] = useState<"all" | PhotoCategory>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const shown = galleryOrder.filter((p) => filter === "all" || p.category === filter);

  const close = useCallback(() => setOpenIndex(null), []);

  return (
    <div>
      {/* Controls sit on a rule with the running count */}
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-white/15 pt-6">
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
        <p aria-live="polite" className="text-sm tabular-nums text-white/60">
          {shown.length} photographs
        </p>
      </div>

      <m.ul
        key={filter}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4"
      >
        {shown.map((photo, i) => {
          const feature = i === 0;
          return (
            <m.li
              key={photo.src}
              className={feature ? "col-span-2 row-span-2" : undefined}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className={`group relative block w-full overflow-hidden rounded-[12px] bg-forest-800 text-left ${
                  feature ? "h-full min-h-[14rem]" : "aspect-[4/5]"
                }`}
                aria-label={`View larger: ${photo.title}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={
                    feature
                      ? "(min-width: 1024px) 50vw, (min-width: 640px) 66vw, 100vw"
                      : "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  }
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/0 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-3 p-4 text-white opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  <span className="text-[0.95rem] font-semibold leading-tight">{photo.title}</span>
                  <Expand className="size-4 shrink-0" />
                </span>
              </button>
            </m.li>
          );
        })}
      </m.ul>

      <Lightbox photos={shown} index={openIndex} onClose={close} onIndex={setOpenIndex} />
    </div>
  );
}
