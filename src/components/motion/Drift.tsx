"use client";

import { useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

/**
 * Wraps a `fill` image inside a clipped frame: the picture drifts slowly against
 * the page as it passes through the screen, so photographs feel placed in depth.
 * Scaled up just enough that the frame edge never shows. Still under reduced motion.
 */
export function Drift({
  children,
  className = "absolute inset-0",
  amount = 7,
}: {
  children: React.ReactNode;
  className?: string;
  /** Travel in percent of the frame height, each way. */
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);

  return (
    <div ref={ref} className={className}>
      <m.div
        className="absolute inset-0 will-change-transform"
        style={reduce ? undefined : { y, scale: 1 + (amount * 2 + 2) / 100 }}
      >
        {children}
      </m.div>
    </div>
  );
}
