import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { ScrollRail } from "@/components/motion/ScrollRail";
import { Icon } from "@/components/ui/Icon";
import { Slideshow } from "@/components/ui/Slideshow";
import { photos } from "@/content/gallery";
import { homeServices } from "@/content/services";

/** Installation photographs that cycle beside the service list. */
const slides = [
  photos.balcony,
  photos.ridge,
  photos.chargeControllers,
  photos.longArray,
  photos.batteryTower,
  photos.boundaryWall,
  photos.dualRoom,
  photos.largeFlat,
];

export function ServicesIndex() {
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
      <Reveal className="max-sm:hidden lg:col-span-5">
        <Slideshow
          photos={slides}
          label="Photographs of our installations"
          className="aspect-[16/11] lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:aspect-auto lg:h-[min(640px,calc(100svh-var(--header-h)-3rem))]"
          sizes="(min-width: 1024px) 520px, 100vw"
        />
      </Reveal>

      <div className="min-w-0 lg:col-span-7">
        <ScrollRail
          label="Our services"
          className="grid grid-cols-2 gap-4"
          lead={<Slideshow photos={slides} label="Photographs of our installations" className="aspect-[16/10]" sizes="100vw" />}
        >
        {homeServices.map((s, i) => (
          <Reveal as="li" key={s.title} delay={(i % 2) * 0.06} className="flex">
            <Link
              href={s.href}
              className="group flex w-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-0.5 hover:border-forest-800/25 hover:shadow-[0_24px_48px_-36px_rgba(6,51,31,0.6)]"
            >
              <span className="flex items-start justify-between">
                <span className="icon-tile">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <ArrowUpRight
                  className="size-5 text-mist transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest-800"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-5 text-[1.12rem] font-bold leading-snug tracking-[-0.015em] text-forest-800">{s.title}</span>
              <span className="mt-1.5 text-[0.94rem] leading-relaxed text-slate">{s.description}</span>
            </Link>
          </Reveal>
        ))}
        </ScrollRail>
      </div>
    </div>
  );
}
