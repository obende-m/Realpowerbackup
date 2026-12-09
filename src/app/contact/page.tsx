import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { Clock } from "@phosphor-icons/react/ssr";
import { Mail, MapPin, Phone } from "@/components/ui/glyphs";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { WhatsAppGlyph, WhatsAppLink } from "@/components/ui/primitives";
import { company, mapEmbedUrl, mapLink } from "@/content/site";
import { stock } from "@/content/stock";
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
        title="Tell us what you"
        accent="need to power."
        lede="Request a quotation or a consultation, or speak to our team directly. We work with homeowners, businesses, institutions and fellow solar companies."
        photo={stock.rooftopSunset}
      />

      {/* Quick contact strip */}
      <section aria-label="How to reach us" className="border-b border-line bg-white">
        <ul className="wrap grid gap-8 py-10 sm:grid-cols-3 sm:py-12">
          {[
            { icon: <Phone className="size-8" />, label: "Call today", value: company.phones[0].display, href: `tel:${company.phones[0].tel}` },
            { icon: <WhatsAppGlyph className="size-8" />, label: "WhatsApp us", value: company.phones[1].display, href: null },
            { icon: <Mail className="size-8" />, label: "Email us", value: company.email, href: `mailto:${company.email}` },
          ].map((item) => (
            <li key={item.label} className="flex min-w-0 items-center gap-4">
              <span aria-hidden="true" className="shrink-0 text-ember-500">
                {item.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-slate">{item.label}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    className="link-draw block w-fit text-[1.15rem] font-bold tracking-[-0.02em] text-forest-800 [overflow-wrap:anywhere]"
                  >
                    {item.value}
                  </a>
                ) : (
                  <WhatsAppLink className="link-draw block w-fit text-[1.15rem] font-bold tracking-[-0.02em] text-forest-800">
                    {item.value}
                  </WhatsAppLink>
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Details and form, edge to edge */}
      <section aria-labelledby="quote-title" id="quote" className="grid lg:grid-cols-2">
        {/* Contact details */}
        <Reveal className="bg-forest-900 px-[var(--gutter)] py-14 text-white sm:py-16 lg:flex lg:justify-end">
          <div className="w-full lg:max-w-[min(100%,38rem)] lg:pr-10">
            <p className="eyebrow-accent text-ember-300">Get in touch</p>
            <h2 className="font-display mt-3 text-[clamp(1.9rem,2.8vw,2.5rem)] font-bold leading-tight tracking-[-0.03em]">
              Contact details
            </h2>
            <p className="mt-4 max-w-md text-white/75">
              Speak to the engineers who will do the work. Call, message or come to the office — whichever suits you.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex gap-5">
                <span aria-hidden="true" className="shrink-0 pt-0.5 text-ember-400">
                  <MapPin className="size-7" />
                </span>
                <address className="not-italic leading-relaxed text-white/85">
                  {company.address.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                  <a href={mapLink} target="_blank" rel="noopener noreferrer" className="link-draw mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-ember-300">
                    Get directions
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </address>
              </li>
              <li className="flex gap-5">
                <span aria-hidden="true" className="shrink-0 pt-0.5 text-ember-400">
                  <Clock weight="regular" className="size-7" />
                </span>
                <p className="leading-relaxed text-white/85">
                  Monday – Saturday, <span className="font-bold text-white">8:00am – 6:00pm</span>
                  <span className="block text-white/60">Sunday closed</span>
                </p>
              </li>
              <li className="flex min-w-0 gap-5">
                <span aria-hidden="true" className="shrink-0 pt-0.5 text-ember-400">
                  <Phone className="size-7" />
                </span>
                <p className="min-w-0 leading-relaxed">
                  <span className="block text-white/60">Calls &amp; WhatsApp</span>
                  {company.phones.map((ph) => (
                    <a key={ph.tel} href={`tel:${ph.tel}`} className="link-draw block w-fit text-lg font-bold text-white">
                      {ph.display}
                    </a>
                  ))}
                </p>
              </li>
              <li className="flex min-w-0 gap-5">
                <span aria-hidden="true" className="shrink-0 pt-0.5 text-ember-400">
                  <Mail className="size-7" />
                </span>
                <p className="min-w-0 leading-relaxed">
                  <span className="block text-white/60">Email</span>
                  <a
                    href={`mailto:${company.email}`}
                    className="link-draw block w-fit font-bold text-white [overflow-wrap:anywhere]"
                  >
                    {company.email}
                  </a>
                </p>
              </li>
            </ul>

            <WhatsAppLink className="btn mt-8 w-full bg-whatsapp text-white hover:bg-whatsapp-dark sm:w-auto">
              <WhatsAppGlyph className="size-5" />
              Chat with us on WhatsApp
            </WhatsAppLink>

            {/* The map sits in this column: it fills the run the details leave
                short of the form, and keeps the address and its location together. */}
            <div className="mt-8 overflow-hidden rounded-[var(--radius-card)] ring-1 ring-white/15">
              <iframe
                title={`Map showing ${company.address.mapQuery}`}
                src={mapEmbedUrl}
                className="block aspect-[4/3] w-full border-0 grayscale-[0.25] sm:aspect-[16/10]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>

        {/* Enquiry form */}
        <Reveal delay={0.1} className="bg-paper px-[var(--gutter)] py-14 sm:py-16">
          <div className="w-full min-w-0 lg:max-w-[min(100%,38rem)] lg:pl-10">
            <p className="eyebrow-accent">Request a quote</p>
            <h2 id="quote-title" className="font-display mt-3 text-[clamp(1.9rem,2.8vw,2.5rem)] font-bold leading-tight tracking-[-0.03em] text-forest-800">
              Drop us a line
            </h2>
            <p className="mb-7 mt-4 text-slate">
              Share a few details about your project and our engineers will get back to you.
            </p>
            <Suspense fallback={<div className="h-[640px] animate-pulse rounded-xl bg-white" aria-hidden="true" />}>
              <EnquiryForm />
            </Suspense>
          </div>
        </Reveal>
      </section>

    </>
  );
}
