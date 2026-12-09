import Image from "next/image";

import { Drift } from "@/components/motion/Drift";
import { MaskReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/primitives";
import { photos } from "@/content/gallery";

const points = [
  {
    title: "Sized, not guessed",
    body: "Every system starts from a measured load, so it carries what you actually run.",
  },
  {
    title: "One team throughout",
    body: "Design, supply, installation, maintenance and repair stay with the same engineers.",
  },
  {
    title: "Homes to institutions",
    body: "The same engineering serves a family home, a business and a federal agency.",
  },
];

/** Three photographs read as one band: the plant room, the roof, the team fitting it. */
const band = [
  { photo: photos.firmanPair, span: "sm:col-span-5" },
  { photo: photos.hillside, span: "sm:col-span-4" },
  { photo: photos.teamInstalling, span: "sm:col-span-3" },
];

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="section-y bg-white">
      <div className="wrap">
        {/* The claim, and the case for it */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <h2 id="intro-title" className="h-section max-w-[15ch] text-forest-800">
              Engineering reliable power for a changing world.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:pt-2">
            <p className="lede">
              Real Power Backup Invention Limited provides professionally designed, adequately sized and efficiently
              installed solar and power backup systems for residential, commercial, institutional and industrial
              applications.
            </p>
            <p className="mt-4 text-slate">
              We design, supply, install, maintain and repair solar power systems, inverters, UPS systems and
              batteries, then stay with each system long after it is switched on.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="outline" arrow>
                About the company
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* One band of real work, all three photographs to a single height */}
        <ul className="mt-11 grid gap-3 sm:grid-cols-12 sm:gap-4 lg:mt-14">
          {band.map(({ photo, span }, i) => (
            <li key={photo.src} className={span}>
              <MaskReveal
                delay={i * 0.1}
                className="relative block h-[clamp(12rem,20vw,18rem)] overflow-hidden rounded-[var(--radius-card)] bg-forest-900"
              >
                <Drift>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                </Drift>
              </MaskReveal>
            </li>
          ))}
        </ul>

        {/* What the belief means in practice */}
        <div className="mt-11 grid gap-10 border-t border-line pt-9 lg:grid-cols-12 lg:gap-14 lg:pt-10">
          <Reveal className="lg:col-span-5">
            <blockquote>
            <p className="font-display text-[clamp(1.5rem,2.4vw,2.05rem)] font-bold leading-[1.15] tracking-[-0.025em] text-forest-800">
              “Energy is everything, and everything is energy.”
            </p>
            <footer className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-ember-700">Our belief</footer>
            </blockquote>
          </Reveal>

          <Stagger as="ul" gap={0.09} className="grid gap-x-10 gap-y-8 sm:grid-cols-3 lg:col-span-7">
            {points.map((point) => (
              <StaggerItem as="li" from="left" key={point.title} className="min-w-0">
                <h3 className="text-[1.02rem] font-bold leading-snug tracking-[-0.015em] text-forest-800">
                  {point.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{point.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
