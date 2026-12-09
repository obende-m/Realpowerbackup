"use client";

import { useRef, useSyncExternalStore } from "react";
import { useScroll } from "motion/react";
import * as m from "motion/react-m";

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
          <h2 id="story-title" className="h-section text-forest-800">
            From Solar Energy Integrated to Real Power.
          </h2>
        </div>

        <ol ref={listRef} className="relative mt-11 grid gap-10 md:grid-cols-4 md:gap-8">
          <span aria-hidden="true" className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-[2px] bg-line md:hidden" />
          <m.span
            aria-hidden="true"
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-[2px] origin-top bg-gradient-to-b from-ember-500 to-ember-300 md:hidden"
            style={{ scaleY: scrollYProgress }}
          />
          <span aria-hidden="true" className="absolute left-0 top-[7px] hidden h-[2px] w-full bg-line md:block" />
          <m.span
            aria-hidden="true"
            className="absolute left-0 top-[7px] hidden h-[2px] w-full origin-left bg-gradient-to-r from-ember-500 to-ember-300 md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 1.2, ease }}
          />
          {milestones.map((item, i) => (
            <m.li
              key={item.marker}
              className="group relative pl-10 md:pl-0 md:pt-11"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{ duration: 0.8, delay: isWide ? 0.2 + i * 0.14 : 0.05, ease }}
            >
              {/* The node answers the pointer: it fills and grows on its own entry. */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 size-4 rounded-full border-[3px] border-ember-500 bg-paper transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 group-hover:bg-ember-500 md:top-0"
              />
              {/* A short riser drops from the node to the entry on hover. */}
              <span
                aria-hidden="true"
                className="absolute left-[7px] top-4 hidden h-6 w-[2px] origin-top scale-y-0 bg-ember-500 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 md:block"
              />
              <div className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
                <p className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-ember-700">{item.marker}</p>
                <h3 className="mt-3 text-[1.18rem] font-bold leading-snug tracking-[-0.02em] text-forest-800 transition-colors duration-200 group-hover:text-ember-700">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{item.body}</p>
              </div>
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
