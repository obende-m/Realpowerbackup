"use client";

import * as m from "motion/react-m";
import { useId } from "react";

type Option = { id: string; label: string };

/** Filter control: a group of toggle buttons with a sliding active pill. */
export function FilterTabs({
  label,
  options,
  value,
  onChange,
  dark = false,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (id: string) => void;
  dark?: boolean;
}) {
  const pillId = useId();
  return (
    <div role="group" aria-label={label} className="-mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none]">
      <div className="flex w-max gap-1.5">
        {options.map((o) => {
          const active = o.id === value;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.id)}
              className={`relative inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors duration-200 ${
                active
                  ? dark
                    ? "text-forest-950"
                    : "text-white"
                  : dark
                    ? "text-white/75 hover:text-white"
                    : "text-ink/70 hover:text-forest-800"
              } ${active ? "" : dark ? "border border-white/15" : "border border-forest-800/15"}`}
            >
              {active && (
                <m.span
                  layoutId={pillId}
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-full ${dark ? "bg-ember-500" : "bg-forest-800"}`}
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative">{o.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
