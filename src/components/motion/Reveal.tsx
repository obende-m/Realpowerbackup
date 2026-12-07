"use client";

import * as m from "motion/react-m";
import type { HTMLMotionProps } from "motion/react";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "header";
};

/** Fades and lifts a block into view once. Used on section-level blocks only. */
export function Reveal({ delay = 0, y = 28, as = "div", children, ...rest }: RevealProps) {
  const Tag = m[as] as typeof m.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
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
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </m.div>
  );
}
