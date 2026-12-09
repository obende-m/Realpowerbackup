import { Clock } from "@phosphor-icons/react/ssr";

import { Mail, MapPin, Phone } from "@/components/ui/glyphs";
import { WhatsAppGlyph, WhatsAppLink } from "@/components/ui/primitives";
import { company, mapLink } from "@/content/site";

/**
 * Slim contact strip above the main navigation: address, phone and opening
 * hours on the left, e-mail and WhatsApp on the right. Desktop only — on
 * phones the same details live in the menu and the fixed action bar.
 */
export function TopBar({ light }: { light: boolean }) {
  const tone = light
    ? "border-transparent text-white/85 [&_a:hover]:text-white"
    : "border-line/70 text-slate [&_a:hover]:text-forest-800";

  return (
    <div
      className={`hidden h-[var(--topbar-h)] items-center border-b text-[0.8rem] transition-colors duration-400 lg:flex ${tone}`}
    >
      <div className="wrap flex w-full items-center justify-between gap-6">
        <ul className="flex items-center gap-8 xl:pl-[7%]">
          <li>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors"
            >
              <MapPin className={`size-4 ${light ? "text-lime-400" : "text-ember-500"}`} />
              Wuye Ultra Modern Market, Abuja
            </a>
          </li>
          <li>
            <a href={`tel:${company.phones[0].tel}`} className="inline-flex items-center gap-2 transition-colors">
              <Phone className={`size-4 ${light ? "text-lime-400" : "text-ember-500"}`} />
              {company.phones[0].display}
            </a>
          </li>
          <li className="hidden items-center gap-2 xl:inline-flex">
            <Clock aria-hidden="true" weight="fill" className={`size-4 ${light ? "text-lime-400" : "text-ember-500"}`} />
            Mon – Sat, 8am – 6pm
          </li>
        </ul>

        <ul className="flex items-center gap-6">
          <li>
            <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 transition-colors">
              <Mail className={`size-4 ${light ? "text-lime-400" : "text-ember-500"}`} />
              {company.email}
            </a>
          </li>
          <li>
            <WhatsAppLink className="inline-flex items-center gap-2 font-semibold transition-colors">
              <WhatsAppGlyph className={`size-4 ${light ? "text-lime-400" : "text-ember-500"}`} />
              WhatsApp us
            </WhatsAppLink>
          </li>
        </ul>
      </div>
    </div>
  );
}
