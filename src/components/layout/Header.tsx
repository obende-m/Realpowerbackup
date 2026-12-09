"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight } from "lucide-react";
import { Mail, Phone } from "@/components/ui/glyphs";

import { company, navigation } from "@/content/site";
import { WhatsAppGlyph, WhatsAppLink } from "@/components/ui/primitives";
import { Logo } from "./Logo";
import { TopBar } from "./TopBar";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Only the home page puts a photograph behind the bar: its hero is built to
  // be seen through. Every inner page carries a solid white bar and starts its
  // banner photograph underneath it.
  const overHero = pathname === "/";
  const solid = !overHero || scrolled || open;
  const overPhoto = !solid;

  return (
    <>
      <a
        href="#main"
        className="btn btn-primary fixed left-4 top-3 z-[70] -translate-y-24 focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-400 ${
          solid
            ? "border-b border-line/80 bg-white/92 shadow-[0_10px_30px_-24px_rgba(6,51,31,0.45)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        {/* Contact strip; it rolls up out of the way once the page is scrolled.
            Collapsed with grid rows rather than height: the strip is fixed, so
            this stays inside the header and never reflows the page. */}
        <div
          className={`grid overflow-hidden transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <TopBar light={overPhoto} />
          </div>
        </div>

        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo className="h-11 w-auto sm:h-[3.25rem]" priority light={overPhoto} onNavigate={() => setOpen(false)} />

          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-4 xl:gap-7">
              {navigation.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative inline-flex min-h-11 items-center whitespace-nowrap text-[0.78rem] uppercase tracking-[0.11em] xl:text-[0.82rem] font-bold transition-colors ${
                        overPhoto
                          ? active
                            ? "text-white"
                            : "text-white/80 hover:text-white"
                          : active
                            ? "text-forest-800"
                            : "text-ink/75 hover:text-forest-800"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-1.5 h-[2px] origin-left rounded-full bg-ember-500 transition-transform duration-200 ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 lg:ml-8">
            <Link href="/contact#quote" className="btn btn-ember hidden !min-h-11 !px-6 !text-[0.78rem] sm:inline-flex">
              Request a Quote
              <ArrowRight className="arrow size-4" aria-hidden="true" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className={`relative inline-flex size-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
                overPhoto
                  ? "border-white/40 text-white hover:bg-white hover:text-forest-900"
                  : "border-forest-800/20 text-forest-800 hover:bg-forest-800 hover:text-white"
              }`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-[2px] w-5 rounded bg-current transition-all duration-200 ${open ? "top-[5px] rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 top-[5px] h-[2px] w-5 rounded bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
                />
                <span
                  className={`absolute left-0 h-[2px] w-5 rounded bg-current transition-all duration-200 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-white pt-[var(--header-h)] lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile" className="wrap flex-1 pt-6">
              <ul className="border-t border-line">
                {navigation.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <m.li
                      key={item.href}
                      className="border-b border-line"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-center justify-between py-4 text-[1.65rem] font-bold tracking-tight text-ink"
                      >
                        <span className={`flex items-center gap-3 ${active ? "text-forest-800" : ""}`}>
                          {active && <span aria-hidden="true" className="size-2 rounded-full bg-ember-500" />}
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`inline-flex size-10 items-center justify-center rounded-full transition-colors duration-200 ${
                            active ? "bg-forest-800 text-white" : "bg-paper text-forest-800 group-hover:bg-forest-800 group-hover:text-white"
                          }`}
                        >
                          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    </m.li>
                  );
                })}
              </ul>
            </nav>
            <m.div
              className="wrap grid gap-3 pb-8 pt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.4 }}
            >
              <Link href="/contact#quote" className="btn btn-ember w-full">
                Request a Quote
                <ArrowRight className="arrow size-4" aria-hidden="true" />
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a href={`tel:${company.phones[0].tel}`} className="btn btn-outline w-full !px-3">
                  <Phone className="size-4" aria-hidden="true" />
                  Call us
                </a>
                <WhatsAppLink className="btn btn-outline w-full !px-3">
                  <WhatsAppGlyph className="size-4" />
                  WhatsApp
                </WhatsAppLink>
              </div>
              <a href={`mailto:${company.email}`} className="mt-2 inline-flex items-center gap-2 text-sm text-slate">
                <Mail className="size-4" aria-hidden="true" />
                {company.email}
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

