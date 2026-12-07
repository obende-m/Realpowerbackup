import Image from "next/image";

import { MaskReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon, type AnyIconName } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/primitives";
import { photos } from "@/content/gallery";

const reasons: { icon: AnyIconName; title: string; body: string }[] = [
  {
    icon: "history",
    title: "In the field since 2007",
    body: "Over 18 years of solar engineering, from our beginnings as Solar Energy Integrated to more than 100 systems delivered.",
  },
  {
    icon: "landmark",
    title: "Proven at institutional scale",
    body: "Our systems have powered federal ministries, regional offices of national agencies and international organisations.",
  },
  {
    icon: "layers",
    title: "Every scale, one team",
    body: "Residential, commercial, institutional and industrial projects, designed and delivered by the same engineers.",
  },
  {
    icon: "handshake",
    title: "Trusted by other installers",
    body: "Other solar companies rely on us as their technical support partner on design and installation.",
  },
  {
    icon: "scale",
    title: "Integrity in how we work",
    body: "Transparency, accountability and professionalism in every quotation, installation and service visit.",
  },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="section-y bg-white">
      <div className="wrap">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Why Real Power</Eyebrow>
            <h2 id="why-title" className="h-section mt-5 text-forest-800">
              The experience to get it right the first time.
            </h2>
          </div>
          <p className="lede lg:col-span-5">
            A power system is a long-term investment. We design it properly, install it neatly and stand behind it.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Shown whole at the photograph's own 4:3 proportions */}
            <MaskReveal className="group relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-forest-900">
              <Image
                src={photos.firmanPair.src}
                alt={photos.firmanPair.alt}
                fill
                sizes="(min-width: 1360px) 620px, (min-width: 1024px) 48vw, 100vw"
                className="photo-zoom object-cover"
              />
            </MaskReveal>
            <Reveal className="group flex items-start gap-5 rounded-[var(--radius-card)] bg-forest-800 p-6 text-white sm:p-7">
              <span className="icon-tile !text-solar-400">
                <Icon name="badge-check" className="size-6" />
              </span>
              <div>
                <h3 className="text-[1.15rem] font-bold leading-snug tracking-[-0.015em]">
                  Designs led by a COREN-certified engineer
                </h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-white/75">
                  Our Lead Design Engineer is certified by the Council for the Regulation of Engineering in Nigeria, and our
                  technicians train continuously on new technologies.
                </p>
              </div>
            </Reveal>
          </div>

          <Stagger as="ul" gap={0.09} className="flex flex-col justify-between border-t border-line lg:col-span-6">
            {reasons.map((r) => (
              <StaggerItem as="li" from="right" key={r.title} className="group flex gap-5 border-b border-line py-6">
                <span className="icon-tile">
                  <Icon name={r.icon} className="size-6" />
                </span>
                <div>
                  <h3 className="text-[1.15rem] font-bold leading-snug tracking-[-0.015em] text-forest-800">{r.title}</h3>
                  <p className="mt-1.5 text-[0.96rem] leading-relaxed text-slate">{r.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
