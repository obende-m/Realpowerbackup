import { Plus } from "@phosphor-icons/react/ssr";
import * as m from "motion/react-m";

import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/sections/SectionHead";
import { ButtonLink } from "@/components/ui/primitives";

/**
 * Answers to what callers actually ask. Every answer is drawn from the
 * company profile: nothing here states a price, warranty or lead time,
 * because none have been supplied.
 */
const faqs = [
  {
    q: "How do I know what size of system I need?",
    a: "You do not have to work it out yourself. We survey the building and measure the load you actually run — what has to stay on, and for how long — then size the panels, inverter and batteries around it. Undersized systems disappoint and oversized ones waste money, so we design to the measurement rather than to a package.",
  },
  {
    q: "Do you work on homes as well as large buildings?",
    a: "Yes. The same engineers handle a single inverter in a family home and a full installation for a federal ministry. The scale changes; the method does not.",
  },
  {
    q: "What areas do you cover?",
    a: "We are based in Wuye, Abuja, and work across the Federal Capital Territory and nationwide. Our installations include regional offices of national agencies outside Abuja.",
  },
  {
    q: "Can you maintain or repair a system somebody else installed?",
    a: "Yes. We maintain and repair solar systems, inverters, UPS systems and batteries, including systems we did not install. We will tell you honestly if a system is better repaired than replaced.",
  },
  {
    q: "Who designs the systems?",
    a: "Our Lead Design Engineer is certified by the Council for the Regulation of Engineering in Nigeria (COREN), and our technicians train continuously as the equipment changes.",
  },
  {
    q: "How do I get a quotation?",
    a: "Send an enquiry through the quote form, call us, or message us on WhatsApp. Tell us what you need to power and we will arrange a site survey; the quotation follows from what we find there.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="section-y bg-white">
      <div className="wrap">
        <SectionHead
          id="faq-title"
          eyebrow="Questions"
          title="The things people ask us first."
          lede="If your question is not here, ask it — we would rather answer it before you commit to anything."
        />

        <div className="mx-auto mt-12 max-w-3xl border-t border-line">
          {faqs.map((faq) => (
            // Each row arrives on its own: the rule draws across, the question rises, the toggle spins in.
            <m.div
              key={faq.q}
              className="relative"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            >
              <m.span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left bg-line"
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease } } }}
              />
              <details
                className="faq-item group relative before:absolute before:-left-3 before:top-5 before:bottom-5 before:w-[3px] before:origin-top before:scale-y-0 before:rounded-full before:bg-ember-500 before:transition-transform before:duration-500 open:before:scale-y-100 sm:before:-left-5"
                name="home-faq"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                  <span className="block overflow-hidden pb-0.5">
                    <m.h3
                      className="text-[1.05rem] font-bold leading-snug tracking-[-0.015em] text-forest-800 transition-colors duration-200 group-open:text-ember-700 sm:text-[1.15rem]"
                      variants={{ hidden: { y: "105%", opacity: 0 }, show: { y: "0%", opacity: 1, transition: { duration: 0.7, delay: 0.12, ease } } }}
                    >
                      {faq.q}
                    </m.h3>
                  </span>
                  <m.span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-8 shrink-0"
                    variants={{ hidden: { scale: 0, rotate: -180 }, show: { scale: 1, rotate: 0, transition: { duration: 0.6, delay: 0.25, ease } } }}
                  >
                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-paper text-forest-800 transition-[background-color,transform,color] duration-300 group-open:rotate-[135deg] group-open:bg-ember-500 group-open:text-white">
                      <Plus weight="bold" className="size-4" />
                    </span>
                  </m.span>
                </summary>
                <p className="faq-answer max-w-[62ch] pb-6 pr-12 text-[0.98rem] leading-relaxed text-slate">{faq.a}</p>
              </details>
            </m.div>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <ButtonLink href="/contact#quote" variant="outline" arrow>
            Ask us your question
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
