import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/primitives";
import { clientSectors } from "@/content/projects";

export function Sectors() {
  return (
    <section aria-labelledby="sectors-title" className="section-y bg-white">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Eyebrow>Who we power</Eyebrow>
          <h2 id="sectors-title" className="h-section mt-5 text-forest-800">
            Trusted across nine sectors.
          </h2>
          <p className="lede mt-5">
            From a family home in Abuja to government offices nationwide, our clients share one need: power they can
            depend on.
          </p>
        </Reveal>

        <div className="lg:col-span-8">
          <Stagger as="ul" gap={0.06} className="grid grid-cols-2 gap-3 md:grid-cols-3 sm:gap-4">
            {clientSectors.map((s) => (
              <StaggerItem
                as="li"
                from="scale"
                key={s.label}
                className="group flex min-h-[8.5rem] flex-col justify-between gap-5 rounded-[var(--radius-card)] border border-line bg-paper/60 p-4 transition-colors duration-500 hover:border-forest-800 hover:bg-forest-800 sm:min-h-[9.5rem] sm:p-6"
              >
                <span className="icon-tile">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <span className="text-[0.98rem] font-bold leading-snug tracking-[-0.015em] text-ink transition-colors duration-500 group-hover:text-white sm:text-[1.12rem]">
                  {s.label}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
