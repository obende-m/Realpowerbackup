"use client";

import { useRef, useSyncExternalStore } from "react";
import { useScroll } from "motion/react";
import * as m from "motion/react-m";

import { Eyebrow } from "@/components/ui/primitives";
import { company } from "@/content/site";

/** Company history. Only the founding year is dated: no other dates are on record. */
const milestones = [
  {
    marker: String(company.founded),
    title: `Founded as ${company.formerName}`,
    body: "The company begins designing and installing solar energy systems in Nigeria.",
  },
  {
    marker: "Growth",
    title: "Trusted by institutions",
    body: "Projects for government ministries, national agencies, schools and international organisations across Nigeria.",
  },
  {
    marker: "Evolution",
    title: company.legalName,
    body: `Registered with the Corporate Affairs Commission (${company.rcNumber}) in Power Technology and Renewable Energy Services.`,
  },
  {
    marker: "Today",
    title: "100+ systems, 18+ years",
    body: "More than one hundred solar energy systems designed, installed and maintained, and still growing.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

const wide = "(min-width: 768px)";
function subscribe(cb: () => void) {
  const mq = window.matchMedia(wide);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function Timeline() {
  const listRef = useRef<HTMLOListElement>(null);
  // Phones: the line grows with the scroll. Wider screens: it draws across once.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const isWide = useSyncExternalStore(subscribe, () => window.matchMedia(wide).matches, () => true);

  return (
    <section aria-labelledby="story-title" className="section-y bg-paper">
      <div className="wrap">
        <div className="max-w-2xl">
          <Eyebrow>Our story</Eyebrow>
          <h2 id="story-title" className="h-section mt-5 text-forest-800">
            From Solar Energy Integrated to Real Power.
          </h2>
        </div>

        <ol ref={listRef} className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
          <span aria-hidden="true" className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-[2px] bg-line md:hidden" />
          <m.span
            aria-hidden="true"
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-[2px] origin-top bg-gradient-to-b from-leaf-500 to-solar-500 md:hidden"
            style={{ scaleY: scrollYProgress }}
          />
          <m.span
            aria-hidden="true"
            className="absolute left-0 top-[7px] hidden h-[2px] w-full origin-left bg-gradient-to-r from-leaf-500 to-solar-500 md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 1.6, ease }}
          />
          {milestones.map((item, i) => (
            <m.li
              key={item.marker}
              className="relative pl-10 md:pl-0 md:pt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{ duration: 0.8, delay: isWide ? 0.25 + i * 0.22 : 0.05, ease }}
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1 size-4 rounded-full border-[3px] md:top-0 ${
                  i === milestones.length - 1 ? "border-solar-500 bg-solar-500" : "border-leaf-500 bg-paper"
                }`}
              />
              <p className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-leaf-600">{item.marker}</p>
              <h3 className="mt-3 text-[1.25rem] font-bold leading-snug tracking-[-0.02em] text-forest-800">{item.title}</h3>
              <p className="mt-2 text-[0.97rem] text-slate">{item.body}</p>
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
