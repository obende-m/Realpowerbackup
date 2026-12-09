"use client";

import { Drift } from "@/components/motion/Drift";
import Image from "next/image";
import Link from "next/link";
import * as m from "motion/react-m";
import { ChevronRight } from "lucide-react";

import type { Photo } from "@/content/gallery";

const ease = [0.22, 1, 0.36, 1] as const;

type PageHeroProps = {
  /** Optional warm label above the headline. Omitted by default: the
   * banner directly above already names the page. */
  eyebrow?: string;
  title: string;
  accent?: string;
  lede: string;
  crumb: string;
  photo?: Photo;
  photoPosition?: string;
  children?: React.ReactNode;
};

/**
 * Inner-page header: a compact dark photographic banner carrying the page
 * name and breadcrumb, then the headline and lede on paper beneath it.
 */
export function PageHero({
  eyebrow,
  title,
  accent,
  lede,
  crumb,
  photo,
  photoPosition = "50% 50%",
  children,
}: PageHeroProps) {
  return (
    <>
      {/* Banner */}
      <section aria-label={crumb} className="relative isolate mt-[var(--chrome-h)] overflow-hidden bg-forest-950">
        {photo && (
          <Drift className="absolute inset-0 -z-10" amount={10}>
            <m.div
              className="absolute inset-0"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                preload
                quality={80}
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: photoPosition }}
              />
            </m.div>
          </Drift>
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest-950/70" />
        <div className="wrap flex flex-col gap-2 py-9 sm:flex-row sm:items-center sm:justify-between sm:py-12">
          <p className="text-[0.95rem] font-bold uppercase tracking-[0.18em] text-white sm:text-[1.05rem]">{crumb}</p>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-white/70">
              <li>
                <Link href="/" className="link-draw hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                {crumb}
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Headline */}
      <section aria-labelledby="page-title" className="bg-paper">
        <div className="wrap py-12 sm:py-16">
          <div className="max-w-[58rem]">
            <div>
              {eyebrow && (
                <m.p
                  className="eyebrow-accent mb-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease }}
                >
                  {eyebrow}
                </m.p>
              )}
              <h1
                id="page-title"
                className="max-w-[17ch] text-[clamp(2.7rem,5.4vw,4.75rem)] font-bold leading-[0.96] tracking-[-0.03em] text-forest-800"
              >
                <span className="block overflow-hidden pb-[0.06em]">
                  <m.span
                    className="block"
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.95, delay: 0.08, ease }}
                  >
                    {title}
                  </m.span>
                </span>
                {accent && (
                  <span className="block overflow-hidden pb-[0.06em]">
                    <m.span
                      className="block text-leaf-500"
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.95, delay: 0.18, ease }}
                    >
                      {accent}
                    </m.span>
                  </span>
                )}
              </h1>
            </div>
            <div className="mt-6">
              <m.p
                className="lede max-w-[52ch]"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease }}
              >
                {lede}
              </m.p>
              {children && (
                <m.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.45, ease }}
                >
                  {children}
                </m.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
