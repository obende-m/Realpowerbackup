import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Phone } from "@/components/ui/glyphs";
import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppGlyph, WhatsAppLink } from "@/components/ui/primitives";
import type { Photo } from "@/content/gallery";
import { photos } from "@/content/gallery";
import { company } from "@/content/site";

type CtaBandProps = {
  title?: string;
  body?: string;
  action?: string;
  photo?: Photo;
};

export function CtaBand({
  title = "Let’s design a power solution that works for you.",
  body = "Whether you are powering a home, business, institution or large-scale facility, our team is ready to help you find the right energy solution.",
  action = "Request a Quote",
  photo = photos.largeFlat,
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-title" className="bg-white sm:px-4 sm:pb-4">
      <div className="relative mx-auto max-w-[1600px] overflow-hidden bg-forest-900 sm:rounded-[20px]">
        <div className="wrap grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12">
          <Reveal className="text-white lg:col-span-7">
            <h2 id="cta-title" className="max-w-2xl text-[clamp(2.5rem,5vw,4.3rem)] font-bold leading-[0.98] tracking-[-0.035em]">
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-lg text-white/80">{body}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/contact#quote" className="btn btn-solar">
                {action}
                <ArrowRight className="arrow size-[1.05rem]" aria-hidden="true" />
              </Link>
              <a href={`tel:${company.phones[0].tel}`} className="btn btn-ghost-light">
                <Phone className="size-4" aria-hidden="true" />
                {company.phones[0].display}
              </a>
              <WhatsAppLink className="btn btn-ghost-light">
                <WhatsAppGlyph className="size-[1.1rem]" />
                WhatsApp
              </WhatsAppLink>
            </div>
            <p className="mt-6 max-w-xl text-[0.95rem] text-white/65">
              Every quote starts with your load: tell us what you need to power, and our engineers size the system
              around it.
            </p>
          </Reveal>
          {/* Desktop only: the photograph sits beside the copy, not under it, and phones skip the download */}
          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] lg:col-span-4 lg:col-start-9 lg:block">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1360px) 400px, 30vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
