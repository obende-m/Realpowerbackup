"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Phone } from "@/components/ui/glyphs";
import { WhatsAppGlyph } from "@/components/ui/primitives";
import { company, whatsappLink } from "@/content/site";

/**
 * Phones only: quote, call and WhatsApp in the thumb zone. It rises as soon as the
 * visitor starts scrolling down a page and stays to the end. A new page starts
 * without it until the visitor scrolls again.
 */
export function MobileActionBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  // A new page starts with the bar hidden.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setVisible(false);
  }

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 24) {
        setVisible(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const phone = company.phones[0];

  return (
    <nav
      aria-label="Quick contact"
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-3 pb-[calc(0.6rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-12px_30px_-18px_rgba(6,51,31,0.35)] backdrop-blur-md transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <ul className="grid grid-cols-[1.45fr_1fr_1.15fr] gap-2 text-[0.86rem] font-semibold">
        <li>
          <Link href="/contact#quote" className="flex min-h-12 items-center justify-center rounded-full bg-solar-500 px-3 text-forest-950 active:scale-[0.97]">
            Request a Quote
          </Link>
        </li>
        <li>
          <a
            href={`tel:${phone.tel}`}
            aria-label={`Call ${phone.display}`}
            className="flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-forest-800/20 px-3 text-forest-800 active:scale-[0.97]"
          >
            <Phone className="size-4" />
            Call
          </a>
        </li>
        <li>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-whatsapp px-3 text-white active:scale-[0.97]"
          >
            <WhatsAppGlyph className="size-4" />
            WhatsApp
          </a>
        </li>
      </ul>
    </nav>
  );
}
