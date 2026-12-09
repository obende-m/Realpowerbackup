import Link from "next/link";

import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { homeServices } from "@/content/services";

/**
 * Three-column grid of services: a light accent icon ranged left of each
 * heading, no card chrome. The whole cell is the link.
 */
export function ServicesIndex() {
  return (
    <Stagger
      as="ul"
      gap={0.045}
      className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-12"
    >
      {homeServices.map((s) => (
        <StaggerItem as="li" key={s.title} from="up" className="min-w-0">
          <Link href={s.href} className="group flex gap-5">
            <span className="mt-1 shrink-0 text-ember-500 transition-transform duration-200 group-hover:-translate-y-1">
              <Icon name={s.icon} weight="regular" className="size-11" />
            </span>
            <span className="block min-w-0">
              <span className="font-display block text-[1.3rem] font-bold leading-tight tracking-[-0.025em] text-forest-800 transition-colors duration-200 group-hover:text-ember-700">
                {s.title}
              </span>
              <span className="mt-3 block text-[0.98rem] leading-relaxed text-slate">{s.description}</span>
            </span>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
