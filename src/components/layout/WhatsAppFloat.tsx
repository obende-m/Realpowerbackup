"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { whatsappLink } from "@/content/site";
import { WhatsAppGlyph } from "@/components/ui/primitives";

/** Unobtrusive WhatsApp button: appears after the visitor has scrolled a little. */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Real Power on WhatsApp"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`group fixed bottom-5 right-5 z-30 flex max-sm:hidden items-center gap-2 rounded-full bg-whatsapp p-3.5 text-white shadow-[0_14px_30px_-12px_rgba(6,51,31,0.55)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-whatsapp-dark sm:bottom-7 sm:right-7 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppGlyph className="size-6" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width,padding] duration-500 group-hover:max-w-40 group-hover:pr-1 sm:inline">
        Chat with us
      </span>
    </a>
  );
}
