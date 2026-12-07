import Image from "next/image";
import Link from "next/link";

import logo from "../../../public/brand/logo.png";
import { company } from "@/content/site";

/** The official logo, unaltered apart from its white background being made transparent. Animates on hover. */
export function Logo({ className = "h-11 w-auto", priority = false }: { className?: string; priority?: boolean }) {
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
        className={`logo-img ${className}`}
        sizes="200px"
        quality={85}
        loading={priority ? "eager" : "lazy"}
      />
      <span aria-hidden="true" className="logo-sheen" />
    </Link>
  );
}
