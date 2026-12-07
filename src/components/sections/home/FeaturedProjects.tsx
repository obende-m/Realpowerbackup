import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { Icon, type AnyIconName } from "@/components/ui/Icon";
import { MapPin } from "@/components/ui/glyphs";
import { projects, sectorLabel, type ProjectSector } from "@/content/projects";

const sectorIcon: Record<ProjectSector, AnyIconName> = {
  government: "landmark",
  international: "globe",
  education: "graduation-cap",
  private: "house",
  community: "lamp",
};

/**
 * Homepage project highlights: four record entries led by their headline figure.
 * On phones the cards pin under the header and stack over one another.
 */
export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section aria-labelledby="projects-title" className="section-y relative overflow-clip bg-forest-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(242,183,5,0.14)_0%,transparent_65%)]"
      />
      <div className="wrap relative">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-solar-400">
              <span className="tick" aria-hidden="true" />
              Selected projects
            </p>
            <h2 id="projects-title" className="h-section mt-5 text-white">
              Trusted by ministries, agencies and international organisations.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-white/75">
              A selection from more than 100 systems delivered across Nigeria. Where we worked through another firm or
              as a subcontractor, we say so.
            </p>
          </div>
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal
              as="li"
              key={p.id}
              delay={(i % 4) * 0.08}
              className="stack-card"
              style={{ "--i": i } as React.CSSProperties}
            >
              <article className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white/[0.05] p-6 ring-1 ring-white/10 max-sm:bg-forest-800 max-sm:shadow-[0_-20px_40px_-28px_rgba(0,0,0,0.75)] transition-[background-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:bg-white/[0.09] hover:ring-solar-500/40 sm:p-7">
                <div className="flex items-center gap-2.5 text-white/60">
                  <Icon name={sectorIcon[p.sector]} className="size-5 text-solar-400" />
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em]">{sectorLabel[p.sector]}</span>
                </div>
                {p.highlight && (
                  <p className="font-display mt-10 whitespace-nowrap text-[clamp(2.5rem,3.5vw,3.3rem)] font-bold leading-none text-solar-400">
                    {p.highlight}
                  </p>
                )}
                <h3 className="mt-5 text-[1.15rem] font-bold leading-snug tracking-[-0.015em] text-white">
                  {p.client}
                </h3>
                <p className="mt-2 flex-1 text-[0.94rem] leading-relaxed text-white/70">{p.scope}</p>
                <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
                  <p className="flex items-center gap-1.5 text-sm text-white/80">
                    <MapPin className="size-4 shrink-0 text-solar-400" />
                    {p.location}
                  </p>
                  {p.role && (
                    <p className="w-fit rounded-lg border border-solar-500/50 px-2.5 py-1 text-[0.76rem] font-semibold text-solar-400">
                      {p.role}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12 flex justify-center">
          <Link href="/projects" className="btn btn-solar">
            View All Projects
            <ArrowRight className="arrow size-[1.05rem]" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
