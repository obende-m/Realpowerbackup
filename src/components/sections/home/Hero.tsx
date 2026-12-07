"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight } from "lucide-react";

import { photos } from "@/content/gallery";
import { company } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;
const lines = ["Reliable energy.", "Engineered for", "your world."];

export function Hero() {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-paper pt-[calc(var(--header-h)+2.25rem)] sm:pt-[calc(var(--header-h)+3rem)]">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <m.p
              className="eyebrow flex items-center gap-3 text-leaf-600"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <span className="tick" aria-hidden="true" />
              Solar &amp; power backup engineering · Abuja
            </m.p>
            <h1 id="hero-title" className="display mt-5 text-forest-800">
              {lines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <m.span
                    className={`block ${i === 2 ? "text-leaf-500" : ""}`}
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1, delay: 0.12 + i * 0.11, ease }}
                  >
                    {line}
                  </m.span>
                </span>
              ))}
            </h1>
          </div>

          <m.div
            className="lg:col-span-5 lg:pb-3"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
          >
            <p className="lede max-w-[34rem]">
              From residential solar installations to complex commercial and institutional power systems,{" "}
              {company.legalName} delivers professionally engineered energy solutions built around reliability,
              performance and sustainability.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/services" className="btn btn-primary">
                Explore Our Solutions
                <ArrowRight className="arrow size-[1.05rem]" aria-hidden="true" />
              </Link>
              <Link href="/contact#quote" className="btn btn-outline">
                Request a Quote
              </Link>
            </div>
          </m.div>
        </div>

        {/* Roof to room: the array on the roof beside the system it feeds inside. */}
        <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-12 lg:gap-5">
          <m.div
            ref={frameRef}
            className="relative h-[clamp(260px,min(42vw,calc(100svh-500px)),540px)] overflow-hidden rounded-[var(--radius-card)] bg-forest-900 lg:col-span-8"
            initial={{ clipPath: "inset(14% 6% 0% 6% round 14px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 14px)" }}
            transition={{ duration: 1.35, delay: 0.25, ease }}
          >
            <m.div className="absolute inset-[-7%_0]" style={{ y: imgY }}>
              <m.div
                className="relative size-full"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.8, delay: 0.25, ease }}
              >
                <Image
                  src={photos.blueRoofSkyline.src}
                  alt={photos.blueRoofSkyline.alt}
                  fill
                  preload
                  quality={85}
                  sizes="(min-width: 1360px) 860px, (min-width: 1024px) 66vw, 100vw"
                  className="object-cover object-[50%_62%]"
                />
              </m.div>
            </m.div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end gap-x-8 gap-y-2 p-5 text-white sm:p-7">
              <HeroFact value="Since 2007" label="Designing & installing" />
              <HeroFact value="100+" label="Systems delivered" />
              <HeroFact value="COREN" label="Certified lead engineer" className="hidden sm:block" />
            </div>
          </m.div>

          <m.div
            className="relative hidden overflow-hidden rounded-[var(--radius-card)] bg-forest-900 lg:col-span-4 lg:block"
            initial={{ clipPath: "inset(14% 0% 0% 0% round 14px)", opacity: 0 }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 14px)", opacity: 1 }}
            transition={{ duration: 1.35, delay: 0.45, ease }}
          >
            <Image
              src={photos.featureWall.src}
              alt={photos.featureWall.alt}
              fill
              sizes="420px"
              className="object-cover object-[50%_40%]"
            />
          </m.div>
        </div>
      </div>
      <div className="h-14 sm:h-16" aria-hidden="true" />
    </section>
  );
}

function HeroFact({ value, label, className = "" }: { value: string; label: string; className?: string }) {
  return (
    <div className={className}>
      <p className="font-display text-2xl font-bold tracking-tight sm:text-[1.9rem]">{value}</p>
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-white/75">{label}</p>
    </div>
  );
}
