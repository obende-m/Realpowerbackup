"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MapPin } from "@/components/ui/glyphs";

import { Icon, type AnyIconName } from "@/components/ui/Icon";
import { projects, projectSectors, sectorLabel, type ProjectSector } from "@/content/projects";
import { FilterTabs } from "./FilterTabs";

const sectorIcon: Record<ProjectSector, AnyIconName> = {
  government: "landmark",
  international: "globe",
  education: "graduation-cap",
  private: "house",
  community: "lamp",
};

/** Column span for the closing card, so the last row of the grid is always full. */
const mdSpan = ["md:col-span-2", "md:col-span-1"];
const lgSpan = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"];

export function ProjectRecord() {
  const [filter, setFilter] = useState<"all" | ProjectSector>("all");
  const shown = projects.filter((p) => filter === "all" || p.sector === filter);
  const available = projectSectors.filter((s) => s.id === "all" || projects.some((p) => p.sector === s.id));

  return (
    <div>
      <FilterTabs
        label="Filter projects by sector"
        options={available.map((s) => ({ id: s.id, label: s.label }))}
        value={filter}
        onChange={(v) => setFilter(v as "all" | ProjectSector)}
      />

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>

      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <m.li
              layout
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 transition-[border-color,box-shadow] duration-200 hover:border-forest-800/25 hover:shadow-[0_24px_48px_-36px_rgba(6,51,31,0.6)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="icon-tile">
                  <Icon name={sectorIcon[p.sector]} className="size-6" />
                </span>
                {p.highlight && (
                  <span className="font-display text-right text-[1.9rem] font-bold leading-none tracking-[-0.03em] text-leaf-500">
                    {p.highlight}
                  </span>
                )}
              </div>
              <p className="mt-6 font-mono text-[0.72rem] uppercase tracking-[0.15em] text-leaf-600">{sectorLabel[p.sector]}</p>
              <h3 className="mt-2 text-[1.22rem] font-bold leading-snug tracking-[-0.02em] text-forest-800">{p.client}</h3>
              {p.role && (
                <p className="mt-3 w-fit rounded-full border border-solar-500/60 bg-solar-500/10 px-2.5 py-0.5 text-[0.78rem] font-semibold text-forest-900">
                  {p.role}
                </p>
              )}
              <p className="mt-3 flex-1 text-[0.96rem] leading-relaxed text-slate">{p.scope}</p>
              <div className="mt-6 border-t border-line pt-4">
                <p className="flex items-center gap-1.5 text-sm font-medium text-ink/75">
                  <MapPin className="size-4 shrink-0 text-leaf-500" aria-hidden="true" />
                  {p.location}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {p.systems.map((s) => (
                    <li key={s} className="rounded-full bg-leaf-100 px-2.5 py-1 text-xs font-semibold text-forest-800">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </m.li>
          ))}
          <m.li
            layout
            key="cta"
            className={`flex flex-col gap-6 self-start rounded-[var(--radius-card)] bg-forest-800 p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8 ${mdSpan[shown.length % 2]} ${lgSpan[shown.length % 3]}`}
          >
            <div>
              <p className="eyebrow text-solar-400">Your project</p>
              <p className="font-display mt-3 max-w-md text-[1.7rem] font-bold leading-snug tracking-[-0.02em]">
                Planning something similar? Tell us what you need to power.
              </p>
            </div>
            <Link href="/contact#quote" className="btn btn-ember shrink-0 self-start sm:self-auto">
              Request a Quote
              <ArrowRight className="arrow size-4" aria-hidden="true" />
            </Link>
          </m.li>
        </AnimatePresence>
      </ul>
    </div>
  );
}
