import { Suspense } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { WhatsAppGlyph, WhatsAppLink } from "@/components/ui/primitives";
import { company, mapEmbedUrl, mapLink } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & Request a Quote | Solar Installers in Abuja",
  description:
    "Request a quote for solar, inverter, UPS or electrical work. Call 0803 681 2193 or 0701 286 2778, WhatsApp us, or visit our office at Wuye Ultra Modern Market, Abuja.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact & quotations"
        title="Tell us what you"
        accent="need to power."
        lede="Request a quotation or a consultation, or speak to our team directly. We work with homeowners, businesses, institutions and fellow solar companies."
      />

      <section aria-labelledby="quote-title" id="quote" className="bg-paper pb-[clamp(4.5rem,9vw,8.5rem)]">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Form */}
          <Reveal className="rounded-[20px] bg-white p-6 shadow-[0_30px_60px_-45px_rgba(6,51,31,0.45)] ring-1 ring-line sm:p-10 lg:col-span-7">
            <h2 id="quote-title" className="text-[clamp(2.1rem,3.2vw,2.7rem)] font-bold tracking-[-0.03em] text-forest-800">
              Request a quote
            </h2>
            <p className="mb-8 mt-2 text-slate">
              Share a few details about your project and our engineers will get back to you.
            </p>
            <Suspense fallback={<div className="h-[640px] animate-pulse rounded-xl bg-paper" aria-hidden="true" />}>
              <EnquiryForm />
            </Suspense>
          </Reveal>

          {/* Direct contact */}
          <Reveal delay={0.1} className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-[20px] bg-forest-800 p-7 text-white sm:p-9">
              <h2 className="text-xl font-bold tracking-[-0.02em]">Speak to us directly</h2>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <Phone className="size-5 text-solar-400" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-white/60">Phone</p>
                    {company.phones.map((p) => (
                      <a key={p.tel} href={`tel:${p.tel}`} className="link-draw mt-0.5 block w-fit text-lg font-semibold">
                        {p.display}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <Mail className="size-5 text-solar-400" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-white/60">Email</p>
                    <a href={`mailto:${company.email}`} className="link-draw mt-0.5 block w-fit break-all text-lg font-semibold">
                      {company.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <MapPin className="size-5 text-solar-400" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-white/60">Office</p>
                    <address className="mt-0.5 not-italic leading-relaxed text-white/90">
                      {company.address.lines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </address>
                  </div>
                </li>
              </ul>
              <WhatsAppLink className="btn mt-8 w-full bg-[#1f9d55] text-white hover:bg-[#178a49]">
                <WhatsAppGlyph className="size-5" />
                Chat with us on WhatsApp
              </WhatsAppLink>
            </div>

            <div className="overflow-hidden rounded-[20px] bg-white ring-1 ring-line">
              <iframe
                title={`Map showing ${company.address.mapQuery}`}
                src={mapEmbedUrl}
                className="block aspect-[4/3] w-full border-0 grayscale-[0.25]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center justify-between px-6 text-sm font-semibold text-forest-800 hover:bg-paper"
              >
                Get directions on Google Maps
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
