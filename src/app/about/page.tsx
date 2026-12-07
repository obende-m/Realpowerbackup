import Image from "next/image";

import { BadgeCheck, Quote } from "@/components/ui/glyphs";

import { MaskReveal, Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Timeline } from "@/components/sections/about/Timeline";
import { Icon, type AnyIconName } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/primitives";
import { photos } from "@/content/gallery";
import { company } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us | Solar Engineering Since 2007",
  description:
    "Founded in 2007 as Solar Energy Integrated, Real Power Backup Invention Limited designs, installs and maintains solar, inverter and UPS power systems across Nigeria. Meet our vision, mission and team.",
  path: "/about",
});

const values: { icon: AnyIconName; title: string; body: string }[] = [
  { icon: "briefcase", title: "Professionalism", body: "Qualified people, proper documentation and work finished to standard." },
  { icon: "scale", title: "Integrity", body: "Honest advice, honest quotations and honest reporting on every job." },
  { icon: "lightbulb", title: "Innovation", body: "Adopting proven new technologies that do more with fewer resources." },
  { icon: "wrench", title: "Resourcefulness", body: "Practical engineering answers for real sites, budgets and constraints." },
  { icon: "shield-check", title: "Accountability", body: "We own our designs and installations, and stand behind them." },
  { icon: "award", title: "Excellence", body: "High standards of quality and performance in everything we deliver." },
  { icon: "badge-check", title: "Commitment to quality", body: "Methods matter as much as results. We do the work the right way." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        eyebrow="About Real Power"
        title="Engineering dependable power"
        accent="since 2007."
        lede="A Nigerian power technology and renewable energy company, delivering professionally designed, adequately sized and efficiently installed solar and power backup systems."
        photo={photos.courtyard}
        photoPosition="40% 50%"
      />

      {/* Company overview */}
      <section aria-labelledby="overview-title" className="section-y bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Company overview</Eyebrow>
            <h2 id="overview-title" className="h-section mt-5 text-forest-800">
              One of Nigeria’s trusted names in power backup and solar.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-[1.05rem] text-slate lg:col-span-6 lg:col-start-7">
            <p className="lede !text-ink/85">
              Established originally as {company.formerName} in {company.founded}, the company has grown into{" "}
              {company.legalName}, a provider of renewable energy and power backup solutions for homes, businesses,
              government institutions and international organisations.
            </p>
            <p>
              We specialise in the design, supply, installation, maintenance and repair of solar power systems, inverter
              systems, Uninterruptible Power Supply (UPS) systems, batteries and other power backup technologies. Over the
              years we have designed, installed and maintained more than one hundred solar energy systems.
            </p>
            <p>
              {company.legalName} is duly registered with the Corporate Affairs Commission ({company.rcNumber}) and
              operates in the field of Power Technology and Renewable Energy Services. Our professional approach has earned
              the confidence of clients across Nigeria.
            </p>
          </Reveal>
        </div>
      </section>

      <Timeline />

      {/* Vision & mission */}
      <section aria-labelledby="vm-title" className="relative overflow-hidden bg-forest-900 text-white">
        <div className="wrap section-y">
          <h2 id="vm-title" className="sr-only">
            Vision and mission
          </h2>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-solar-400">
                <span className="tick" aria-hidden="true" />
                Our vision
              </p>
              <p className="font-display mt-6 text-[clamp(1.45rem,2.3vw,2rem)] font-semibold leading-[1.3] tracking-[-0.02em]">
                To become the foremost provider of high-quality, innovative, and cost-effective solar energy systems and
                power solutions in Nigeria and Africa, delivering clean, reliable, and environmentally sustainable energy
                that is competitive with conventional power sources.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="lg:border-l lg:border-white/12 lg:pl-20">
              <p className="eyebrow flex items-center gap-3 text-solar-400">
                <span className="tick" aria-hidden="true" />
                Our mission
              </p>
              <p className="mt-6 text-[1.1rem] leading-relaxed text-white/90">
                At {company.legalName}, our mission is to contribute to the growth and development of the renewable energy
                industry by providing efficient, reliable, and sustainable power solutions that enhance productivity,
                improve quality of life, and support economic development throughout Nigeria and Africa.
              </p>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-white/70">
                Through innovation, professionalism, and technical excellence, we are committed to educating, facilitating,
                and promoting the adoption of renewable energy technologies that ensure energy independence and
                environmental sustainability.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy-title" className="section-y bg-white">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Our philosophy</Eyebrow>
            <h2 id="philosophy-title" className="sr-only">
              Our philosophy
            </h2>
            <Quote className="mt-8 size-10 text-solar-500" aria-hidden="true" />
            <blockquote className="mt-4 text-[clamp(2.6rem,5.6vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.03em] text-forest-800">
              Energy is everything, and <span className="text-leaf-500">everything is energy.</span>
            </blockquote>
            <div className="mt-8 grid gap-5 text-slate sm:grid-cols-2">
              <p>
                Energy is fundamental to economic growth, industrial development and modern standards of living. As demand
                rises, so does the need for power that is sustainable, reliable and responsible.
              </p>
              <p>
                We promote energy efficiency and eco-friendly technology that reduces dependence on fossil fuels, extending
                the life of natural resources, cutting emissions and strengthening energy security.
              </p>
            </div>
          </Reveal>
          <MaskReveal className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] lg:col-span-5">
            <Image src={photos.stairwell.src} alt={photos.stairwell.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
          </MaskReveal>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="section-y bg-paper">
        <div className="wrap">
          <Reveal className="max-w-2xl">
            <Eyebrow>Business standards</Eyebrow>
            <h2 id="values-title" className="h-section mt-5 text-forest-800">
              The values behind every installation.
            </h2>
            <p className="lede mt-5">
              We believe the methods used to achieve results are just as important as the results themselves.
            </p>
          </Reveal>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={(i % 4) * 0.06}
                style={{ "--i": i } as React.CSSProperties}
                className="stack-card group rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[0_-18px_36px_-30px_rgba(6,51,31,0.45)] sm:p-7 sm:shadow-none"
              >
                <span className="icon-tile">
                  <Icon name={v.icon} className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold tracking-[-0.015em] text-forest-800">{v.title}</h3>
                <p className="mt-2 text-[0.97rem] text-slate">{v.body}</p>
              </Reveal>
            ))}
            <Reveal
              as="li"
              delay={0.24}
              style={{ "--i": values.length } as React.CSSProperties}
              className="stack-card flex flex-col justify-end rounded-[var(--radius-card)] bg-forest-800 p-6 text-white sm:p-7"
            >
              <p className="eyebrow text-solar-400">Our principles</p>
              <p className="mt-3 text-[1.15rem] font-semibold leading-snug">
                Transparency, accountability, integrity and respect.
              </p>
            </Reveal>
          </ul>
        </div>
      </section>

      {/* Leadership & team */}
      <section aria-labelledby="team-title" className="section-y bg-white">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Leadership</Eyebrow>
            {/* When a portrait of the Managing Director is supplied, add it above the name in this card. */}
            <div className="group mt-8 rounded-[var(--radius-card)] bg-forest-800 p-8 text-white sm:p-10">
              <span className="icon-tile !text-solar-400">
                <Icon name="users" className="size-6" />
              </span>
              <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-solar-400">{company.managingDirector.role}</p>
              <h3 className="mt-2 text-[clamp(1.6rem,2.4vw,2rem)] font-bold leading-tight tracking-[-0.025em]">
                {company.managingDirector.name}
              </h3>
              <p className="mt-5 border-t border-white/12 pt-5 text-[0.98rem] leading-relaxed text-white/80">
                Engr. Christopher Tunde Olaniran leads {company.legalName} as Managing Director, guiding the company’s
                engineering direction, project delivery and client relationships.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>Our team</Eyebrow>
            <h2 id="team-title" className="h-section mt-5 text-forest-800">
              Engineers, technicians and project managers.
            </h2>
            <p className="lede mt-6">
              Our greatest asset is a team of skilled solar design engineers, technicians and project managers with extensive
              expertise in renewable energy technology.
            </p>
            <div className="mt-8 flex gap-4 rounded-[var(--radius-card)] bg-leaf-100 p-6">
              <BadgeCheck className="mt-0.5 size-7 shrink-0 text-forest-800" aria-hidden="true" />
              <p className="text-[0.98rem] text-ink/85">
                Our <strong className="text-forest-800">Lead Design Engineer is certified by the Council for the Regulation of
                Engineering in Nigeria (COREN)</strong>, and our technical personnel train continuously to keep pace with new
                technologies and industry best practice.
              </p>
            </div>
            <p className="mt-6 text-slate">
              Alongside our own residential, commercial, institutional and industrial projects, we serve as technical support
              partners to other solar companies.
            </p>
            <h3 className="mt-10 text-lg font-bold text-forest-800">Corporate governance</h3>
            <p className="mt-2 text-slate">
              We are committed to sound corporate governance and ethical business practice. Our governance framework promotes
              transparency, accountability, responsibility and effectiveness, guided by internationally recognised principles,
              with integrity, professionalism and compliance in every aspect of our operations.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Work with an experienced engineering team."
        body="Tell us about your home, business or facility and we will recommend a power solution sized for it."
        action="Request a Consultation"
        photo={photos.ridge}
      />
    </>
  );
}
