
import { MapPin } from "@/components/ui/glyphs";

import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink, Eyebrow } from "@/components/ui/primitives";
import { projects, sectorLabel } from "@/content/projects";

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section aria-labelledby="projects-title" className="section-y bg-paper">
      <div className="wrap">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Selected projects</Eyebrow>
            <h2 id="projects-title" className="h-section mt-5 text-forest-800">
              Experience that powers real results.
            </h2>
            <p className="lede mt-5">
              Federal ministries, national agencies, rural communities and international organisations: a selection of
              the assignments we have delivered across Nigeria.
            </p>
          </div>
          <ButtonLink href="/projects" variant="primary" arrow className="self-start lg:self-auto">
            View All Projects
          </ButtonLink>
        </Reveal>

        <ol className="mt-14 grid gap-x-12 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 0.08} className="group border-t border-forest-800/15 py-8">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-leaf-600">{sectorLabel[p.sector]}</p>
                  <h3 className="mt-3 text-[clamp(1.3rem,2.1vw,1.7rem)] font-bold leading-tight tracking-[-0.025em] text-ink transition-colors group-hover:text-forest-800">
                    {p.client}
                  </h3>
                </div>
                {p.highlight && (
                  <p className="shrink-0 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-forest-800 shadow-[inset_0_0_0_1px_rgba(10,69,39,0.12)]">
                    {p.highlight}
                  </p>
                )}
              </div>
              <p className="mt-3 max-w-lg text-[0.98rem] text-slate">{p.scope}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <span className="inline-flex items-center gap-1.5 text-ink/75">
                  <MapPin className="size-3.5 text-leaf-500" aria-hidden="true" />
                  {p.location}
                </span>
                {p.role && (
                  <span className="inline-flex items-center rounded-full border border-solar-500/60 bg-solar-500/10 px-2.5 py-0.5 text-[0.8rem] font-semibold text-forest-900">
                    {p.role}
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
