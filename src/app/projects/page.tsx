import { Reveal } from "@/components/motion/Reveal";
import { Gallery } from "@/components/projects/Gallery";
import { ProjectRecord } from "@/components/projects/ProjectRecord";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { clientSectors } from "@/content/projects";
import { company } from "@/content/site";
import { photos } from "@/content/gallery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects | Solar & Power Backup Installations in Nigeria",
  description:
    "Solar and inverter projects for federal ministries, TCN regional offices, REA solar mini-grids in Enugu, UNOCHA, NURHI, schools and homes, plus a gallery of Real Power installations.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumb="Projects"
        title="Installed, commissioned"
        accent="and maintained."
        photo={photos.largeFlat}
        photoPosition="50% 45%"
        lede="Solar and backup power for national institutions, international organisations, communities, schools and homes. These are some of the projects behind our record."
      >
        <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-forest-800/15 pt-6">
          {[
            { k: "Systems delivered", v: `${company.systemsDelivered}+` },
            { k: "Years in the field", v: `${company.yearsExperience}+` },
            { k: "Sectors served", v: String(clientSectors.length) },
          ].map((s) => (
            <div key={s.k}>
              <dt className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-slate">{s.k}</dt>
              <dd className="font-display mt-1 text-[2.2rem] font-bold tracking-[-0.03em] text-forest-800">{s.v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* Project record from the company profile */}
      <section aria-labelledby="record-title" className="section-y bg-white">
        <div className="wrap">
          <Reveal className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow-accent mb-4">Our record</p>
              <h2 id="record-title" className="h-section text-forest-800">
                From the Federal Secretariat to family homes.
              </h2>
            </div>
            <p className="lede lg:col-span-5">
              A selection from our record. Where we delivered through another firm or as a subcontractor, the card says
              so.
            </p>
          </Reveal>
          <ProjectRecord />
        </div>
      </section>

      {/* Installation gallery */}
      <section aria-labelledby="gallery-title" className="section-y bg-forest-900 text-white">
        <div className="wrap">
          <Reveal className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 id="gallery-title" className="text-[clamp(2.35rem,4.3vw,3.75rem)] font-bold leading-[1] tracking-[-0.032em]">
                Our workmanship, photographed on site.
              </h2>
            </div>
            <p className="text-lg text-white/75 lg:col-span-5">
              Rooftop arrays and inverter rooms from our own installations. Select any photograph to view
              it in full.
            </p>
          </Reveal>
          <Gallery />
        </div>
      </section>

      {/* The gallery and the CTA are both dark, so they need a seam. A brand
          rule reads as a deliberate divider; a white sliver read as a gap. */}
      <div className="h-1 bg-ember-500" aria-hidden="true" />
      <CtaBand
        title="Your project could be next."
        body="From a single home to sites across the country, we bring the same engineering care to every installation."
        action="Request a Quote"
      />
    </>
  );
}
