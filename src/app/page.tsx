import type { Metadata } from "next";

import { CtaBand } from "@/components/sections/CtaBand";
import { FeaturedProjects } from "@/components/sections/home/FeaturedProjects";
import { Hero } from "@/components/sections/home/Hero";
import { Intro } from "@/components/sections/home/Intro";
import { Sectors } from "@/components/sections/home/Sectors";
import { ServicesIndex } from "@/components/sections/home/ServicesIndex";
import { Stats } from "@/components/sections/home/Stats";
import { WhyChoose } from "@/components/sections/home/WhyChoose";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink, Eyebrow } from "@/components/ui/primitives";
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
      <Stats />

      <section aria-labelledby="services-title" className="section-y bg-paper">
        <div className="wrap">
          <Reveal className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>What we do</Eyebrow>
              <h2 id="services-title" className="h-section mt-5 text-forest-800">
                Complete energy solutions. One experienced team.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="lede">
                Design, supply, installation, maintenance and repair for solar, backup and electrical systems of every
                size.
              </p>
              <div className="mt-6">
                <ButtonLink href="/services" variant="outline" arrow>
                  All services
                </ButtonLink>
              </div>
            </div>
          </Reveal>
          <ServicesIndex />
        </div>
      </section>

      <WhyChoose />
      <FeaturedProjects />
      <Sectors />
      <CtaBand />
    </>
  );
}
