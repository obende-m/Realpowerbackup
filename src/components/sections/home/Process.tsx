import Image from "next/image";

import { Drift } from "@/components/motion/Drift";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/sections/SectionHead";
import { ButtonLink } from "@/components/ui/primitives";
import { stock } from "@/content/stock";

const steps = [
  {
    title: "Site survey and load assessment",
    body: "We visit the building, measure what you actually run and for how long, and look at the roof, the space and the existing wiring.",
  },
  {
    title: "System design and quotation",
    body: "Our engineers size the panels, inverter and storage around that load, then put it in writing — what is included, and what it costs.",
  },
  {
    title: "Supply and installation",
    body: "We supply the equipment and install it ourselves: mounting, cabling, protection and changeover, finished neatly and labelled.",
  },
  {
    title: "Commissioning and aftercare",
    body: "We test the system under load, show you how to run it, and come back for maintenance and repair for as long as you own it.",
  },
];

/**
 * Numbered four-step account of how a job runs. The photograph is not a card:
 * it fills the left half of the section, edge to edge and floor to ceiling,
 * dropping to a banner above the steps on narrow screens.
 */
export function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-paper">
      <div className="mx-auto grid max-w-[112rem] lg:grid-cols-2">
        {/* Half the section, as background */}
        <div className="relative h-[62vw] max-h-[26rem] bg-forest-900 sm:h-[48vw] lg:h-auto lg:max-h-none lg:min-h-[34rem]">
          <Drift className="absolute inset-0 overflow-hidden">
            <Image
              src={stock.installerDrillingPanel.src}
              alt={stock.installerDrillingPanel.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[50%_45%]"
            />
          </Drift>
        </div>

        {/* The steps, held to the page's right gutter */}
        <div className="section-y px-[var(--gutter)] lg:pl-12 xl:pl-16">
          <div className="w-full min-w-0 lg:max-w-[min(100%,38rem)]">
            <SectionHead
              id="process-title"
              align="start"
              eyebrow="How we work"
              title="Four steps from first call to lasting power."
              lede="No guesswork and no surprises on the invoice. Every project follows the same sequence, whether it is one inverter or a whole ministry building."
            />

            <Stagger as="ol" gap={0.1} className="mt-9 lg:mt-10">
              {steps.map((step, i) => (
                <StaggerItem
                  as="li"
                  from="up"
                  key={step.title}
                  className="flex gap-5 border-b border-line py-6 first:pt-0 last:border-b-0 sm:gap-7"
                >
                  <span
                    aria-hidden="true"
                    className="font-display shrink-0 text-[2.1rem] font-bold leading-none text-ember-500 sm:text-[2.6rem]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="h-card text-forest-800">{step.title}</h3>
                    <p className="mt-2 text-[0.98rem] leading-relaxed text-slate">{step.body}</p>
                  </div>
                </StaggerItem>
              ))}
              <li className="pt-8">
                <ButtonLink href="/contact#quote" variant="outline" arrow>
                  Book a site survey
                </ButtonLink>
              </li>
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
