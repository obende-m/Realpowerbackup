"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import logo from "../../../public/brand/logo.png";
import logoWhite from "../../../public/brand/logo-white.png";
import { company } from "@/content/site";

/**
 * The official logo, unaltered apart from its white background being made transparent.
 * `light` swaps to the all-white version, used over the homepage photograph.
 * Always links home (on the homepage it glides back to the top). The sheen plays on
 * hover, on touch, and when the visitor starts scrolling while the logo is on screen.
 */
export function Logo({
  className = "h-11 w-auto",
  priority = false,
  light = false,
  onNavigate,
}: {
  className?: string;
  priority?: boolean;
  light?: boolean;
  onNavigate?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let playing = false;
    let idle: number | undefined;
    const play = () => {
      if (playing) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      playing = true;
      el.removeAttribute("data-play");
      void el.offsetWidth; // restart the animation
      el.setAttribute("data-play", "");
      window.setTimeout(() => {
        el.removeAttribute("data-play");
        playing = false;
      }, 1250);
    };
    // Scrolling: play once when a scroll starts, not on every frame.
    let resting = true;
    const onScroll = () => {
      if (resting) play();
      resting = false;
      window.clearTimeout(idle);
      idle = window.setTimeout(() => (resting = true), 900);
    };

    el.addEventListener("pointerdown", play);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("pointerdown", play);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(idle);
    };
  }, []);

  return (
    <Link
      ref={ref}
      href="/"
      aria-label={`${company.legalName}, home`}
      className="logo-anim shrink-0 items-center rounded-md"
      style={{ "--logo-mask": `url(${logo.src})` } as React.CSSProperties}
      onClick={() => {
        onNavigate?.();
        if (pathname === "/") {
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        }
      }}
    >
      <Image
        src={logo}
        alt={company.legalName}
        className={`logo-img transition-opacity duration-500 ${light ? "opacity-0" : "opacity-100"} ${className}`}
        sizes="200px"
        quality={85}
        loading={priority ? "eager" : "lazy"}
      />
      <Image
        src={logoWhite}
        alt=""
        aria-hidden="true"
        className={`logo-img absolute inset-0 transition-opacity duration-500 ${light ? "opacity-100" : "opacity-0"} ${className}`}
        sizes="200px"
        quality={85}
        loading={priority ? "eager" : "lazy"}
      />
      <span aria-hidden="true" className="logo-sheen" />
    </Link>
  );
}
