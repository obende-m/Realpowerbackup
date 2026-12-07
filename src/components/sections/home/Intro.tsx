import Image from "next/image";
import { Check } from "@/components/ui/glyphs";

import { MaskReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/primitives";
import { photos } from "@/content/gallery";

const points = [
  "Systems sized properly for the load they carry, not guessed",
  "One team from design and supply to maintenance and repair",
  "Designs led by a COREN-certified engineer",
  "Clean, reliable power for homes, businesses and institutions",
];

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="section-y bg-white">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="relative max-lg:order-last lg:col-span-6">
          <div className="grid grid-cols-5 gap-4">
            <MaskReveal className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src={photos.firmanMarble.src}
                alt={photos.firmanMarble.alt}
                fill
                sizes="(min-width: 1024px) 380px, 60vw"
                className="object-cover"
              />
            </MaskReveal>
            <div className="col-span-2 flex flex-col gap-4 pt-16">
              <MaskReveal delay={0.12} className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
                <Image
                  src={photos.redRoof.src}
                  alt={photos.redRoof.alt}
                  fill
                  sizes="(min-width: 1024px) 250px, 40vw"
                  className="object-cover"
                />
              </MaskReveal>
              <Reveal delay={0.2} className="hidden rounded-[var(--radius-card)] bg-forest-800 p-5 text-white sm:block">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-leaf-300">Our belief</p>
                <p className="mt-2 text-[1.02rem] font-semibold leading-snug">
                  “Energy is everything, and everything is energy.”
                </p>
              </Reveal>
            </div>
          </div>
          <Reveal className="mt-4 rounded-[var(--radius-card)] bg-forest-800 p-5 text-white sm:hidden">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-leaf-300">Our belief</p>
                <p className="mt-2 text-[1.02rem] font-semibold leading-snug">
                  “Energy is everything, and everything is energy.”
                </p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6 lg:pl-8">
          <h2 id="intro-title" className="h-section text-forest-800">
            Engineering reliable power for a changing world.
          </h2>
          <p className="lede mt-6">
            Real Power Backup Invention Limited provides professionally designed, adequately sized and efficiently
            installed solar and power backup systems for residential, commercial, institutional and industrial
            applications.
          </p>
          <p className="mt-4 text-slate">
            We design, supply, install, maintain and repair solar power systems, inverters, UPS systems and batteries,
            then stay with each system long after it is switched on.
          </p>
          <Stagger as="ul" gap={0.1} delay={0.25} className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <StaggerItem
                as="li"
                from="left"
                key={point}
                className="flex gap-3 border-t border-line pt-3 text-[0.95rem] leading-snug text-ink/85"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-leaf-500" aria-hidden="true" />
                {point}
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-9">
            <ButtonLink href="/about" variant="outline" arrow>
              About the company
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
