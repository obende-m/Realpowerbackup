import { Reveal } from "@/components/motion/Reveal";

type SectionHeadProps = {
  /** Small warm label above the heading. */
  eyebrow: string;
  title: string;
  /** Ties the section's aria-labelledby to the heading. */
  id: string;
  lede?: string;
  /** Centred by default; `start` keeps it left-aligned for asymmetric sections. */
  align?: "center" | "start";
  tone?: "dark" | "light";
  className?: string;
};

/**
 * The standard section opener: a warm eyebrow, a display heading and an
 * optional lede. Centred unless a section needs it ranged left.
 */
export function SectionHead({
  eyebrow,
  title,
  id,
  lede,
  align = "center",
  tone = "dark",
  className = "",
}: SectionHeadProps) {
  const centred = align === "center";
  return (
    <Reveal className={`${centred ? "section-head" : "max-w-2xl"} ${className}`}>
      <p className={`eyebrow-accent ${tone === "light" ? "text-ember-300" : ""}`}>{eyebrow}</p>
      <h2 id={id} className={`h-section mt-4 ${tone === "light" ? "text-white" : "text-forest-800"}`}>
        {title}
      </h2>
      {lede && <p className={`lede mt-5 ${tone === "light" ? "!text-white/75" : ""}`}>{lede}</p>}
    </Reveal>
  );
}
