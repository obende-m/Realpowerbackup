"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight } from "lucide-react";

import { MapPin, Phone } from "@/components/ui/glyphs";
import { WhatsAppGlyph, WhatsAppLink } from "@/components/ui/primitives";
import { photos } from "@/content/gallery";
import { company, mapLink } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;
const lines = ["Reliable energy.", "Engineered for your world."];

/** Full-screen photograph with the headline over it, stat and photo cards, and a contact strip. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(100svh,680px)] flex-col overflow-hidden bg-forest-950 text-white"
    >
      {/* Photograph */}
      <m.div className="absolute inset-0 -z-10" style={{ y: imgY }}>
        <m.div className="relative size-full" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2, ease }}>
          <Image
            src={photos.blueRoofSkyline.src}
            alt={photos.blueRoofSkyline.alt}
            fill
            preload
            quality={85}
            sizes="100vw"
            className="object-cover object-[50%_60%]"
          />
        </m.div>
      </m.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-950/70 via-forest-950/25 to-forest-950/85" />

      <div className="wrap flex flex-1 flex-col pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+2.5rem)]">
        <h1 id="hero-title" className="text-[clamp(3.4rem,9.6vw,9.4rem)] font-bold leading-[0.9] text-white">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.04em]">
              <m.span
                className={`block ${i === 1 ? "text-lime-400" : ""}`}
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.05, delay: 0.15 + i * 0.12, ease }}
              >
                {line}
              </m.span>
            </span>
          ))}
        </h1>

        <div className="mt-auto grid gap-10 pb-8 pt-12 lg:grid-cols-12 lg:items-end">
          <m.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
          >
            <p className="max-w-[34rem] text-[clamp(1.08rem,1.4vw,1.3rem)] font-medium leading-relaxed text-white/90">
              From federal ministries and national agencies to family homes in Abuja, we design, install and maintain
              solar and backup power built for reliability.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/contact#quote" className="btn btn-solar">
                Request a Quote
                <ArrowRight className="arrow size-[1.05rem]" aria-hidden="true" />
              </Link>
              <Link href="/about" className="btn btn-ghost-light">
                About the company
                <ArrowRight className="arrow size-[1.05rem]" aria-hidden="true" />
              </Link>
            </div>
          </m.div>

          <div className="hidden justify-end gap-4 sm:flex lg:col-span-6">
            <m.div
              className="flex w-56 flex-col justify-between rounded-[var(--radius-card)] bg-lime-400 p-5 text-forest-950"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.75, ease }}
            >
              <p className="text-[0.72rem] font-bold uppercase leading-snug tracking-[0.08em]">
                Solar energy systems designed, installed &amp; maintained
              </p>
              <p className="font-display mt-6 text-[3.6rem] font-bold leading-none">100+</p>
            </m.div>
            <m.div
              className="relative h-52 w-64 overflow-hidden rounded-[var(--radius-card)] bg-forest-900"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.88, ease }}
            >
              <Image src={photos.featureWall.src} alt={photos.featureWall.alt} fill sizes="256px" className="object-cover" />
              <span className="absolute bottom-3 left-3 rounded-full bg-forest-900 px-3 py-1 text-xs font-semibold text-white">Since 2007</span>
            </m.div>
          </div>
        </div>

        {/* Contact strip */}
        <m.ul
          className="grid gap-x-3 border-t border-white/25 py-3 text-sm text-white/85 sm:grid-cols-3 sm:py-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <li>
            <WhatsAppLink className="link-draw inline-flex min-h-11 items-center gap-2 hover:text-white">
              <WhatsAppGlyph className="size-4 text-lime-400" />
              Chat on WhatsApp
            </WhatsAppLink>
          </li>
          <li className="sm:text-center">
            <a href={mapLink} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex min-h-11 items-center gap-2 hover:text-white">
              <MapPin className="size-4 text-lime-400" />
              Wuye Ultra Modern Market, Abuja
            </a>
          </li>
          <li className="sm:text-right">
            <a href={`tel:${company.phones[0].tel}`} className="link-draw inline-flex min-h-11 items-center gap-2 hover:text-white">
              <Phone className="size-4 text-lime-400" />
              {company.phones[0].display}
            </a>
          </li>
        </m.ul>
      </div>
    </section>
  );
}
