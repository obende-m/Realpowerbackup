import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Check } from "@/components/ui/glyphs";

import { MaskReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ScrollRail } from "@/components/motion/ScrollRail";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Icon } from "@/components/ui/Icon";
import { serviceCategories } from "@/content/services";
import { stock } from "@/content/stock";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services | Solar, Inverter, UPS & Electrical Engineering",
  description:
    "Solar power system design and installation, solar street lighting, solar boreholes, inverter and UPS backup, batteries, AVRs, electrical wiring, energy audits and consultancy in Abuja and across Nigeria.",
  path: "/services",
});

const ctaLabel: Record<string, string> = {
  "renewable-energy": "Enquire about solar",
  "power-backup": "Enquire about backup power",
  electrical: "Enquire about electrical work",
  consultancy: "Book a consultation",
};

const enquiryHref = (type: string) => `/contact?type=${encodeURIComponent(type)}#quote`;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        title="Every part of your power system,"
        accent="handled by one team."
        lede="Design, supply, installation, maintenance and repair across four service areas, from a single home inverter to institutional solar projects."
        photo={stock.solarFarm}
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {serviceCategories.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-forest-800/15 bg-white px-4 text-sm font-semibold text-forest-800 transition-colors hover:border-forest-800 hover:bg-forest-800 hover:text-white"
              >
                <Icon name={c.icon} className="size-4 text-leaf-500 transition-colors group-hover:text-solar-400" />
                {c.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {serviceCategories.map((cat, ci) => {
        const flip = ci % 2 === 1;
        return (
          <section
            key={cat.id}
            id={cat.id}
            aria-labelledby={`${cat.id}-title`}
            className={`section-y ${ci % 2 === 0 ? "bg-white" : "bg-paper"}`}
          >
            <div className="wrap">
              <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
                  <span className="icon-tile [&_svg]:!size-14">
                    <Icon name={cat.icon} className="size-7" />
                  </span>
                  <p className="eyebrow-accent mt-6">{`0${ci + 1}`} — Service area</p>
                  <h2 id={`${cat.id}-title`} className="h-section mt-3 text-forest-800">
                    {cat.title}
                  </h2>
                  <p className="lede mt-5">{cat.intro}</p>
                  <Stagger as="ul" gap={0.09} delay={0.2} className="mt-7 space-y-3">
                    {cat.benefits.map((b) => (
                      <StaggerItem as="li" from="up" key={b} className="flex gap-3 text-ink/85">
                        <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-leaf-100">
                          <Check className="size-3 text-forest-800" aria-hidden="true" />
                        </span>
                        {b}
                      </StaggerItem>
                    ))}
                  </Stagger>
                  <Link href={enquiryHref(cat.enquiry)} className="btn btn-primary mt-9">
                    {ctaLabel[cat.id]}
                    <ArrowRight className="arrow size-[1.05rem]" aria-hidden="true" />
                  </Link>
                </Reveal>

                {cat.photo && (
                  <MaskReveal
                    className={`group relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] max-sm:hidden lg:col-span-6 lg:aspect-[5/4] ${
                      flip ? "lg:order-1" : ""
                    }`}
                  >
                    <Image
                      src={cat.photo.src}
                      alt={cat.photo.alt}
                      fill
                      sizes="(min-width: 1024px) 620px, 100vw"
                      className="photo-zoom object-cover"
                    />
                  </MaskReveal>
                )}
              </div>

              <div className="mt-10 sm:mt-14">
                <ScrollRail
                  label={`${cat.title}: what is included`}
                  className="grid grid-cols-2 gap-4 lg:grid-cols-3"
                  lead={
                    cat.photo && (
                      // Phones: the section photo pins with its cards instead of sitting alone above them
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-forest-900">
                        <Image src={cat.photo.src} alt={cat.photo.alt} fill sizes="100vw" className="object-cover" />
                      </div>
                    )
                  }
                >
                {cat.items.map((item, i) => (
                  <Reveal
                    as="li"
                    key={item.title}
                    delay={(i % 3) * 0.06}
                    className={`group rounded-[var(--radius-card)] border border-line p-6 sm:p-7 ${ci % 2 === 0 ? "bg-paper/70" : "bg-white"}`}
                  >
                    <span className="icon-tile">
                      <Icon name={item.icon} className="size-6" />
                    </span>
                    <h3 className="mt-5 text-[1.12rem] font-bold tracking-[-0.015em] text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-[0.96rem] text-slate">{item.description}</p>
                  </Reveal>
                ))}
                </ScrollRail>
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand
        title="Not sure which service you need?"
        body="Tell us what you want to power. Our engineers will assess your needs and recommend the right combination of solar, backup and electrical work."
        action="Talk to Our Technical Team"
      />
    </>
  );
}
