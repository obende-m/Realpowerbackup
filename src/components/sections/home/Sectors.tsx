import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/sections/SectionHead";
import { Icon } from "@/components/ui/Icon";
import { clientSectors } from "@/content/projects";

/** Who the work is for, set exactly like "What we do": no card chrome, icon ranged left. */
export function Sectors() {
  return (
    <section aria-labelledby="sectors-title" className="section-y bg-white">
      <div className="wrap">
        <SectionHead
          id="sectors-title"
          eyebrow="Who we serve"
          title="Nine sectors we serve."
          lede="From a family home in Abuja to government offices nationwide, our clients share one need: power they can depend on."
        />

        <Stagger
          as="ul"
          gap={0.04}
          className="mt-11 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-8"
        >
          {clientSectors.map((s) => (
            <StaggerItem as="li" from="up" key={s.label} className="flex min-w-0 items-center gap-5">
              <span aria-hidden="true" className="shrink-0 text-ember-500">
                <Icon name={s.icon} weight="regular" className="size-10" />
              </span>
              <span className="font-display min-w-0 text-[1.2rem] font-bold leading-tight tracking-[-0.025em] text-forest-800">
                {s.label}
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
