"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { whatsappLink } from "@/content/site";
import { WhatsAppGlyph } from "@/components/ui/primitives";

/**
 * Unobtrusive WhatsApp button: appears once the visitor has scrolled past the
 * first screenful.
 *
 * The trigger is an IntersectionObserver on a sentinel rather than a scroll
 * listener, so nothing runs per frame while the page moves. The label opens on
 * hover with grid columns: the button is fixed, so that stays contained to it
 * and never reflows the page.
 */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <>
      {/* Marks the first screenful; once it leaves, the button arrives. */}
      <div ref={sentinel} aria-hidden="true" className="pointer-events-none absolute top-0 h-80 w-px" />
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Real Power on WhatsApp"
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        className={`group fixed bottom-5 right-5 z-30 flex max-sm:hidden items-center rounded-full bg-whatsapp p-3.5 text-white shadow-[0_14px_30px_-12px_rgba(6,51,31,0.55)] transition-[transform,opacity,background-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-whatsapp-dark sm:bottom-7 sm:right-7 ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <WhatsAppGlyph className="size-6 shrink-0" />
        <span className="hidden grid-cols-[0fr] overflow-hidden transition-[grid-template-columns] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] sm:grid">
          <span className="overflow-hidden whitespace-nowrap text-sm font-semibold transition-[padding] duration-200 group-hover:pl-2 group-focus-visible:pl-2">
            Chat with us
          </span>
        </span>
      </a>
    </>
  );
}
