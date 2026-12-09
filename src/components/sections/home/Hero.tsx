"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight } from "lucide-react";

import { stock } from "@/content/stock";
import { company } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

const facts = [
  { value: `${company.yearsExperience}+`, label: "Years in practice" },
  { value: `${company.systemsDelivered}+`, label: "Systems delivered" },
  { value: "Abuja", label: "Base of operations" },
];

/**
 * Full-bleed photograph with the headline centred over it, a single accent
 * call to action, and a band of key figures along the foot.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(100svh,680px)] flex-col overflow-hidden bg-forest-950 text-white"
    >
      {/* Photograph */}
      <m.div className="absolute inset-0 -z-10" style={{ y: imgY }}>
        <m.div
          className="relative size-full"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease }}
        >
          <Image
            src={stock.aerialArrayRows.src}
            alt={stock.aerialArrayRows.alt}
            fill
            preload
            quality={85}
            sizes="100vw"
            className="object-cover object-[50%_50%]"
          />
        </m.div>
      </m.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-950/75 via-forest-950/45 to-forest-950/85"
      />

      <div className="wrap flex flex-1 flex-col items-center justify-center pb-10 pt-[calc(var(--chrome-h)+3.5rem)] text-center">
        <m.p
          className="eyebrow-wide text-white"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          Clean power, properly engineered
        </m.p>

        <h1
          id="hero-title"
          className="mt-6 max-w-[18ch] text-[clamp(2.55rem,8vw,7.5rem)] font-bold leading-[0.92] text-white"
        >
          <span className="block overflow-hidden pb-[0.04em]">
            <m.span
              className="block"
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.05, delay: 0.12, ease }}
            >
              Power that never
            </m.span>
          </span>
          <span className="block overflow-hidden pb-[0.04em]">
            <m.span
              className="block text-lime-400"
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.05, delay: 0.2, ease }}
            >
              lets you down.
            </m.span>
          </span>
        </h1>

        <m.p
          className="mt-7 max-w-[46rem] text-[clamp(1.05rem,1.35vw,1.25rem)] font-medium leading-relaxed text-white/85"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
        >
          From federal ministries and national agencies to family homes in Abuja, we design, install and maintain
          solar and backup power built for reliability.
        </m.p>

        <m.div
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease }}
        >
          <Link href="/contact#quote" className="btn btn-ember">
            Request a Quote
            <ArrowRight className="arrow size-[1.05rem]" aria-hidden="true" />
          </Link>
          <Link href="/projects" className="btn btn-ghost-light">
            See our work
            <ArrowRight className="arrow size-[1.05rem]" aria-hidden="true" />
          </Link>
        </m.div>
      </div>

      {/* Key figures */}
      <m.dl
        className="wrap grid grid-cols-3 gap-x-4 border-t border-white/20 py-5 text-center sm:py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.55 }}
      >
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="sr-only">{fact.label}</dt>
            <dd>
              <span className="font-display block text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-none text-white">
                {fact.value}
              </span>
              <span className="mt-1.5 block text-[0.6rem] uppercase tracking-[0.08em] text-white/70 sm:text-[0.78rem] sm:tracking-[0.14em]">
                {fact.label}
              </span>
            </dd>
          </div>
        ))}
      </m.dl>
    </section>
  );
}
