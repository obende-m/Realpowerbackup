import Image from "next/image";
import Link from "next/link";

import logo from "../../../public/brand/logo.png";
import logoWhite from "../../../public/brand/logo-white.png";
import { company } from "@/content/site";

/**
 * The official logo, unaltered apart from its white background being made transparent.
 * `light` swaps to the all-white version, used over the homepage photograph. Animates on hover.
 */
export function Logo({
  className = "h-11 w-auto",
  priority = false,
  light = false,
}: {
  className?: string;
  priority?: boolean;
  light?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${company.legalName}, home`}
      className="logo-anim shrink-0 items-center rounded-md"
      style={{ "--logo-mask": `url(${logo.src})` } as React.CSSProperties}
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
