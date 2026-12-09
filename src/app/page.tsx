import type { Metadata } from "next";

import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHead } from "@/components/sections/SectionHead";
import { Faq } from "@/components/sections/home/Faq";
import { FeaturedProjects } from "@/components/sections/home/FeaturedProjects";
import { Hero } from "@/components/sections/home/Hero";
import { Intro } from "@/components/sections/home/Intro";
import { Process } from "@/components/sections/home/Process";
import { Sectors } from "@/components/sections/home/Sectors";
import { ServicesIndex } from "@/components/sections/home/ServicesIndex";
import { WhyChoose } from "@/components/sections/home/WhyChoose";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/primitives";
import { company } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `Solar Installation & Power Backup in Abuja | ${company.legalName}` },
  description:
    "Solar power systems, inverter and UPS backup, batteries and electrical installations for homes, businesses and institutions in Abuja and across Nigeria. Established 2007 · 100+ systems delivered.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <FeaturedProjects />

      <section aria-labelledby="services-title" className="section-y bg-white">
        <div className="wrap">
          <SectionHead
            id="services-title"
            eyebrow="What we do"
            title="Complete energy solutions. One experienced team."
            lede="Design, supply, installation, maintenance and repair for solar, backup and electrical systems of every size."
          />
          <div className="mt-11 lg:mt-12">
            <ServicesIndex />
          </div>
          <Reveal className="mt-12 text-center">
            <ButtonLink href="/services" variant="outline" arrow>
              All services
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <Process />
      <WhyChoose />
      <Sectors />
      <Faq />
      <CtaBand />
    </>
  );
}
