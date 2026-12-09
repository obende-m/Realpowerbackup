import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon, type AnyIconName } from "@/components/ui/Icon";
import { Handshake, MapPin } from "@/components/ui/glyphs";
import { projects, sectorLabel, type ProjectSector } from "@/content/projects";

const sectorIcon: Record<ProjectSector, AnyIconName> = {
  government: "landmark",
  international: "globe",
  education: "graduation-cap",
  private: "house",
  community: "lamp",
};

/**
 * Homepage project highlights, set as a register rather than as cards: one
 * ruled row per entry, figure first, with the delivery role stated where the
 * work came through another firm.
 */
export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section aria-labelledby="projects-title" className="section-y bg-forest-900 text-white">
      <div className="wrap">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 id="projects-title" className="h-section text-white">
              From federal ministries to family homes.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-white/75">
              A selection from our project record across Nigeria. Where we worked through another firm or as a
              subcontractor, we say so.
            </p>
          </div>
        </Reveal>

        <Stagger as="ul" gap={0.08} className="mt-9 border-t border-white/15">
          {featured.map((p) => (
            <StaggerItem as="li" from="left" key={p.id} className="border-b border-white/15">
              <article className="group grid items-baseline gap-x-8 gap-y-3 py-6 transition-colors duration-200 hover:bg-white/[0.04] lg:grid-cols-12 lg:py-7">
                {/* Figure */}
                <div className="min-w-0 transition-transform duration-200 delay-[60ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 lg:col-span-3">
                  <p className="flex items-center gap-2.5 text-[0.72rem] uppercase tracking-[0.16em] text-ember-300">
                    <Icon name={sectorIcon[p.sector]} className="size-4 shrink-0" />
                    {sectorLabel[p.sector]}
                  </p>
                  {p.highlight && (
                    <p className="font-display mt-3 text-[clamp(2.4rem,3.6vw,3.4rem)] font-bold leading-none tracking-[-0.03em] text-white">
                      {p.highlight}
                    </p>
                  )}
                </div>

                {/* Client and scope */}
                <div className="min-w-0 lg:col-span-6">
                  <h3 className="text-[1.2rem] font-bold leading-snug tracking-[-0.02em] text-white">{p.client}</h3>
                  <p className="mt-2 max-w-[56ch] text-[0.96rem] leading-relaxed text-white/70">{p.scope}</p>
                </div>

                {/* Where, and on whose paper */}
                <div className="min-w-0 space-y-2.5 lg:col-span-3">
                  <p className="flex items-start gap-2 text-sm text-white/80">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-ember-300" />
                    {p.location}
                  </p>
                  {p.role && (
                    <p className="flex items-start gap-2 text-[0.84rem] font-semibold leading-snug text-ember-300">
                      <Handshake className="mt-0.5 size-4 shrink-0" />
                      {p.role}
                    </p>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-10">
          <Link href="/projects" className="btn btn-ember">
            View All Projects
            <ArrowRight className="arrow size-[1.05rem]" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
