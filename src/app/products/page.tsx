import Image from "next/image";
import { Drift } from "@/components/motion/Drift";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Phone } from "@/components/ui/glyphs";

import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { Icon } from "@/components/ui/Icon";
import { WhatsAppGlyph, WhatsAppLink } from "@/components/ui/primitives";
import { stock } from "@/content/stock";
import { productCategories } from "@/content/products";
import { company } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Products & Solutions | Solar Panels, Inverters & Batteries",
  description:
    "Solar panels, hybrid inverters, lithium and deep-cycle batteries, charge controllers, UPS systems, AVRs and solar street lighting, supplied, installed and maintained by Real Power in Abuja and across Nigeria.",
  path: "/products",
});

const enquiryHref = (type: string, product: string) =>
  `/contact?type=${encodeURIComponent(type)}&product=${encodeURIComponent(product)}#quote`;

export default function ProductsPage() {
  const withPhoto = productCategories.filter((p) => p.photo);
  const withoutPhoto = productCategories.filter((p) => !p.photo);

  return (
    <>
      <PageHero
        crumb="Products & Solutions"
        title="The equipment behind"
        accent="dependable power."
        lede="We supply and install the components of complete solar and backup systems, chosen to suit each site and fitted by engineers who will maintain them."
        photo={stock.inverterBatteryWall}
        photoPosition="50% 40%"
      />

      {/* Equipment shown in the company's own installations */}
      <section aria-labelledby="equipment-title" className="section-y bg-white">
        <div className="wrap">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow-accent mb-4">What we supply</p>
              <h2 id="equipment-title" className="h-section text-forest-800">
                From the roof to the plant room.
              </h2>
            </div>
            <p className="lede lg:col-span-5">
              Every photograph here is from one of our own installations: the same class of equipment we specify for your
              project.
            </p>
          </Reveal>

          <div className="mt-11 grid gap-5 md:grid-cols-2">
            {withPhoto.map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 0.08}>
                <Link
                  href={enquiryHref(p.enquiry, p.title)}
                  className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-[border-color,box-shadow] duration-200 hover:border-forest-800/30 hover:shadow-[0_30px_60px_-40px_rgba(6,51,31,0.55)]"
                >
                  {p.photo && (
                    <div className="relative aspect-[16/10] overflow-hidden bg-forest-900">
                      <Image
                        src={p.photo.src}
                        alt={p.photo.alt}
                        fill
                        sizes="(min-width: 1360px) 640px, (min-width: 768px) 50vw, 100vw"
                        className="photo-zoom object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <div className="flex items-center gap-4">
                      <span className="icon-tile">
                        <Icon name={p.icon} className="size-6" />
                      </span>
                      <h3 className="text-[1.5rem] font-bold tracking-[-0.025em] text-forest-800">{p.title}</h3>
                    </div>
                    <p className="mt-4 flex-1 text-[0.98rem] text-slate">{p.description}</p>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                      <ul className="flex flex-wrap gap-2">
                        {p.uses.map((u) => (
                          <li key={u} className="rounded-full bg-leaf-100 px-3 py-1 text-xs font-semibold text-forest-800">
                            {u}
                          </li>
                        ))}
                      </ul>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800">
                        Enquire
                        <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Further equipment categories */}
      <section aria-labelledby="more-title" className="section-y bg-paper">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow-accent mb-4">Also available</p>
            <h2 id="more-title" className="h-section text-forest-800">
              Protection, storage and lighting.
            </h2>
            <p className="lede mt-5">
              Backup batteries, clean-power equipment and solar lighting, all supplied, installed and maintained.
            </p>
          </Reveal>
          <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:col-span-8">
            {withoutPhoto.map((p, i) => (
              <Reveal as="li" key={p.id} delay={(i % 2) * 0.06} className="bg-white">
                <Link
                  href={enquiryHref(p.enquiry, p.title)}
                  className="group flex h-full flex-col p-6 transition-colors duration-200 hover:bg-paper/70"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="icon-tile [&_svg]:size-8">
                      <Icon name={p.icon} />
                    </span>
                    <ArrowUpRight
                      className="size-4 text-mist transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember-500"
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="mt-5 text-[1.08rem] font-bold tracking-[-0.02em] text-forest-800 transition-colors duration-200 group-hover:text-ember-700">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[0.93rem] leading-relaxed text-slate">{p.description}</p>
                  <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-leaf-600">
                    {p.uses.join(" · ")}
                  </p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Selection help */}
      <section aria-labelledby="help-title">
        <div className="relative isolate overflow-hidden bg-forest-900">
          <Drift className="absolute inset-0 -z-10">
            <Image
              src={stock.controlCabinet.src}
              alt=""
              fill
              sizes="(min-width: 1600px) 1600px, 100vw"
              className="-z-10 object-cover"
            />
          </Drift>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/95 via-forest-950/85 to-forest-950/60"
          />
          <Reveal className="wrap grid items-center gap-10 py-16 text-white sm:py-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="help-title" className="text-[clamp(2.3rem,4vw,3.4rem)] font-bold leading-[1] tracking-[-0.035em]">
                Need help selecting the right system?
              </h2>
              <p className="mt-4 max-w-xl text-lg text-white/80">
                Equipment only performs when it is matched to the load. Tell us what you need to power and for how long, and
                our engineers will specify the right inverter, storage and panel capacity.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <Link href="/contact?type=Consultancy#quote" className="btn btn-ember w-full sm:w-auto">
                Talk to Our Technical Team
              </Link>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={`tel:${company.phones[0].tel}`} className="btn btn-ghost-light">
                  <Phone className="size-4" aria-hidden="true" />
                  {company.phones[0].display}
                </a>
                <WhatsAppLink className="btn btn-ghost-light" message="Hello Real Power, I need help choosing the right solar or backup system.">
                  <WhatsAppGlyph className="size-[1.1rem]" />
                  WhatsApp
                </WhatsAppLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
