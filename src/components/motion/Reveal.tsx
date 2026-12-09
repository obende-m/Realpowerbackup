"use client";

import { useSyncExternalStore } from "react";
import * as m from "motion/react-m";
import type { HTMLMotionProps, Variants } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/** The scripted half of the motion palette; the CSS half lives in globals.css
 *  as --dur-quick / --dur-standard / --dur-slow. Interaction feedback is never
 *  scripted here: it belongs to the quick step, in CSS. */
export const dur = { standard: 0.4, slow: 0.8 } as const;

type Tag = "div" | "li" | "ul" | "ol" | "dl" | "section" | "header" | "article";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  x?: number;
  as?: Tag;
};

/** Fades and slides a block into view once. */
export function Reveal({ delay = 0, y = 28, x = 0, as = "div", children, ...rest }: RevealProps) {
  const El = m[as] as typeof m.div;
  return (
    <El
      initial={{ opacity: 0, y: x ? 0 : y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: dur.slow, delay, ease }}
      {...rest}
    >
      {children}
    </El>
  );
}

/** Image mask reveal: the frame opens from the bottom edge. */
export function MaskReveal({ delay = 0, children, className, ...rest }: HTMLMotionProps<"div"> & { delay?: number }) {
  return (
    <m.div
      className={className}
      initial={{ clipPath: "inset(18% 0% 0% 0% round 14px)", opacity: 0.001 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 14px)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: dur.slow, delay, ease }}
      {...rest}
    >
      {children}
    </m.div>
  );
}

type StaggerProps = HTMLMotionProps<"div"> & {
  as?: Tag;
  /** Seconds between one child and the next. */
  gap?: number;
  delay?: number;
};

const phoneQuery = "(max-width: 639.98px)";
function subscribePhone(cb: () => void) {
  const mq = window.matchMedia(phoneQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
/** True on phone widths. The server renders the wide layout's behaviour. */
export function useIsPhone() {
  return useSyncExternalStore(subscribePhone, () => window.matchMedia(phoneQuery).matches, () => false);
}

/**
 * Parent that plays its StaggerItem children in sequence when the group enters view.
 * On phones a list is taller than the screen, so a group trigger would finish the lower
 * items before anyone sees them: there, each item plays as it reaches the screen.
 */
export function Stagger({ as = "div", gap = 0.08, delay = 0, children, ...rest }: StaggerProps) {
  const El = m[as] as typeof m.div;
  const isPhone = useIsPhone();
  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: gap, delayChildren: delay } },
  };
  if (isPhone) return <El {...rest}>{children}</El>;
  return (
    <El initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }} variants={variants} {...rest}>
      {children}
    </El>
  );
}

export type StaggerFrom = "up" | "left" | "right" | "scale";

const hiddenBy: Record<StaggerFrom, Record<string, number>> = {
  up: { opacity: 0, y: 32 },
  left: { opacity: 0, x: -36 },
  right: { opacity: 0, x: 36 },
  scale: { opacity: 0, scale: 0.9, y: 16 },
};

type StaggerItemProps = HTMLMotionProps<"div"> & { as?: Tag; from?: StaggerFrom };

/** One step of a Stagger group (on phones it watches the screen itself). */
export function StaggerItem({ as = "div", from = "up", children, ...rest }: StaggerItemProps) {
  const El = m[as] as typeof m.div;
  const isPhone = useIsPhone();
  const variants: Variants = {
    hidden: hiddenBy[from],
    // A scripted reveal that plays once: the slow step of the motion palette.
    show: { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: isPhone ? dur.slow : dur.standard + 0.2, ease } },
  };
  const own = isPhone ? { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -8% 0px" } } : {};
  return (
    <El variants={variants} {...own} {...rest}>
      {children}
    </El>
  );
}
