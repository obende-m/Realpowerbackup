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
  action = "Request a Project Consultation",
  photo = photos.largeFlat,
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-title" className="bg-white sm:px-4 sm:pb-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden bg-forest-900 sm:rounded-[20px]">
        <Image src={photo.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-55" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950 via-forest-950/80 to-forest-900/20" />
        <div className="wrap py-20 sm:py-28">
          <Reveal className="max-w-3xl text-white">
            <p className="eyebrow flex items-center gap-3 text-solar-400">
              <span className="tick" aria-hidden="true" />
              Start your project
            </p>
            <h2 id="cta-title" className="mt-5 max-w-2xl text-[clamp(2.5rem,5vw,4.3rem)] font-bold leading-[0.98] tracking-[-0.035em]">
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
