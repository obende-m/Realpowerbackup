"use client";

import Image from "next/image";
import Link from "next/link";
import * as m from "motion/react-m";
import { ChevronRight } from "lucide-react";

import type { Photo } from "@/content/gallery";

const ease = [0.22, 1, 0.36, 1] as const;

type PageHeroProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  lede: string;
  crumb: string;
  photo?: Photo;
  photoPosition?: string;
  children?: React.ReactNode;
};

/** Shared header for inner pages: breadcrumb, headline and an optional photograph. */
export function PageHero({ eyebrow, title, accent, lede, crumb, photo, photoPosition = "50% 50%", children }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-paper pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3rem)]">
      <div className="wrap pb-14 sm:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-slate">
            <li>
              <Link href="/" className="link-draw hover:text-forest-800">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5 text-mist" />
            </li>
            <li aria-current="page" className="font-semibold text-forest-800">
              {crumb}
            </li>
          </ol>
        </nav>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <m.p
              className="eyebrow flex items-center gap-3 text-leaf-600"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span className="tick" aria-hidden="true" />
              {eyebrow}
            </m.p>
            <h1 id="page-title" className="mt-5 text-[clamp(2.9rem,6.2vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.03em] text-forest-800">
              <span className="block overflow-hidden pb-[0.06em]">
                <m.span className="block" initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 0.95, delay: 0.08, ease }}>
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
          <div className="lg:col-span-5 lg:pb-2">
            <m.p
              className="lede max-w-xl"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease }}
            >
              {lede}
            </m.p>
            {children && (
              <m.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45, ease }}>
                {children}
              </m.div>
            )}
          </div>
        </div>

        {photo && (
          <m.div
            className="relative mt-10 h-[clamp(220px,34vw,460px)] overflow-hidden rounded-[var(--radius-card)] bg-forest-900 sm:mt-14"
            initial={{ clipPath: "inset(14% 4% 0% 4% round 14px)", opacity: 0 }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 14px)", opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease }}
          >
            <m.div className="relative size-full" initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.6, delay: 0.2, ease }}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload
                quality={85}
                sizes="(min-width: 1360px) 1280px, 100vw"
                className="object-cover"
                style={{ objectPosition: photoPosition }}
              />
            </m.div>
          </m.div>
        )}
      </div>
    </section>
  );
}
