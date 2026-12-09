"use client";

import { Drift } from "@/components/motion/Drift";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

import { company } from "@/content/site";
import { clientSectors } from "@/content/projects";
import { stock } from "@/content/stock";

/**
 * Every figure here traces to the company profile. There are no percentages
 * on record, so there are none on screen: a ring that is not a real proportion
 * is decoration pretending to be data.
 */
const figures = [
  { value: company.yearsExperience, suffix: "+", label: "Years in practice", caption: `Since ${company.founded}` },
  { value: company.systemsDelivered, suffix: "+", label: "Systems delivered", caption: "Designed, installed, maintained" },
  { value: clientSectors.length, suffix: "", label: "Sectors served", caption: "Homes to federal agencies" },
  { value: 6, suffix: "", label: "Geopolitical zones", caption: "Reached across Nigeria" },
];

function Figure({ value, suffix, label, caption, index }: (typeof figures)[number] & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    // Reduced motion still runs through animate(), at zero duration: the
    // figure lands immediately without a synchronous setState in the effect.
    const controls = animate(reduced ? value : 0, value, {
      duration: reduced ? 0 : 1.1,
      delay: reduced ? 0 : index * 0.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduced, value, index]);

  return (
    <div ref={ref} className="group min-w-0 border-t border-white/20 pt-6">
      {/* The rule under each figure fills as the number lands. */}
      <span aria-hidden="true" className="block h-[2px] w-0 bg-ember-500 transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-12" />
      <p className="font-display mt-4 text-[clamp(2.75rem,5vw,4rem)] font-bold leading-none tracking-[-0.035em] text-white">
        <span className="tabular-nums">{shown}</span>
        {suffix}
      </p>
      <p className="mt-3 text-[0.82rem] font-bold uppercase tracking-[0.16em] text-ember-300">{label}</p>
      <p className="mt-1.5 text-[0.95rem] text-white/70">{caption}</p>
    </div>
  );
}

/** Full-bleed band of the company's real figures, counting up as it arrives. */
export function FiguresBand() {
  return (
    <section aria-labelledby="figures-title">
      <div className="relative isolate overflow-hidden bg-forest-950">
        <Drift className="absolute inset-0 -z-10">
          <Image
            src={stock.panelsAgainstSky.src}
            alt=""
            fill
            sizes="(min-width: 1600px) 1600px, 100vw"
            className="-z-10 object-cover"
          />
        </Drift>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest-950/88" />
        <div className="wrap py-16 sm:py-20">
          <h2 id="figures-title" className="sr-only">
            Real Power in numbers
          </h2>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {figures.map((f, i) => (
              <Figure key={f.label} {...f} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
