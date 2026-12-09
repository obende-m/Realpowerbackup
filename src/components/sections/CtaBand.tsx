import Image from "next/image";
import { Drift } from "@/components/motion/Drift";
import { ArrowRight } from "lucide-react";
import { Phone } from "@/components/ui/glyphs";
import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppGlyph, WhatsAppLink } from "@/components/ui/primitives";
import { stock } from "@/content/stock";
import { company } from "@/content/site";

type CtaBandProps = {
  title?: string;
  body?: string;
  action?: string;
};

export function CtaBand({
  title = "Let’s design a power solution that works for you.",
  body = "Whether you are powering a home, business, institution or large-scale facility, our team is ready to help you find the right energy solution.",
  action = "Request a Quote",
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-title">
      <div className="relative isolate overflow-hidden bg-forest-900">
        <Drift className="absolute inset-0 -z-10">
          <Image
            src={stock.arrayRowsBlueSky.src}
            alt=""
            fill
            sizes="(min-width: 1600px) 1600px, 100vw"
            className="-z-10 object-cover"
          />
        </Drift>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/95 via-forest-950/85 to-forest-950/60"
        />
        <div className="wrap grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12">
          <Reveal className="text-white lg:col-span-7">
            <h2 id="cta-title" className="max-w-2xl text-[clamp(2.5rem,5vw,4.3rem)] font-bold leading-[0.98] tracking-[-0.035em]">
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-lg text-white/80">{body}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/contact#quote" className="btn btn-ember">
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
        </div>
      </div>
    </section>
  );
}
