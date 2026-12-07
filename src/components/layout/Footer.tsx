import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Mail, MapPin, Phone } from "@/components/ui/glyphs";

import { company, mapLink, navigation } from "@/content/site";
import { serviceCategories } from "@/content/services";
import { Logo } from "./Logo";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-paper text-ink">
      <div className="wrap pt-20 sm:pt-24">
        {/* Tagline statement */}
        <div className="border-b border-line pb-14">
          <p className="font-display text-[clamp(2.4rem,5.4vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.038em] text-forest-800">
            Powering Homes, Empowering Businesses,{" "}
            <span className="text-leaf-500">Sustaining the Future.</span>
          </p>
 
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo className="h-12 w-auto" />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-slate">
              Solar power, inverter, UPS and electrical engineering for homes, businesses, institutions and industry
              across Nigeria. Established in {company.founded} as {company.formerName}.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="eyebrow text-slate">Company</h2>
            <ul className="mt-5 space-y-1">
              {navigation.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-draw inline-flex min-h-10 items-center text-[0.95rem] text-ink/80 hover:text-forest-800">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-slate">Services</h2>
            <ul className="mt-5 space-y-1">
              {serviceCategories.map((c) => (
                <li key={c.id}>
                  <Link href={`/services#${c.id}`} className="link-draw inline-flex min-h-10 items-center text-[0.95rem] text-ink/80 hover:text-forest-800">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-slate">Contact</h2>
            <ul className="mt-5 space-y-4 text-[0.95rem]">
              <li className="flex gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-leaf-600" aria-hidden="true" />
                <span className="flex flex-col">
                  {company.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="link-draw inline-flex min-h-9 w-fit items-center text-ink/85 hover:text-forest-800">
                      {p.display}
                    </a>
                  ))}
                  <span className="text-[0.82rem] text-slate">Both numbers: calls &amp; WhatsApp</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 size-4 shrink-0 text-leaf-600" aria-hidden="true" />
                <a href={`mailto:${company.email}`} className="link-draw break-all text-ink/85 hover:text-forest-800">
                  {company.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-leaf-600" aria-hidden="true" />
                <a href={mapLink} target="_blank" rel="noopener noreferrer" className="group text-ink/85 hover:text-forest-800">
                  {company.address.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-leaf-600">
                    Open in Google Maps
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-7 pb-24 text-[0.82rem] text-slate sm:flex-row sm:gap-6 sm:pb-8">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <p className="font-mono tracking-wide">CAC {company.rcNumber}</p>
        </div>
      </div>
    </footer>
  );
}
