"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type CounterProps = {
  to: number;
  from?: number;
  suffix?: string;
  duration?: number;
};

/**
 * Counts up every time it scrolls into view, and resets when it leaves, so a
 * visitor scrolling back sees the count again. The server HTML carries the
 * final value, so the figure is correct without JavaScript or with reduced motion.
 */
export function Counter({ to, from = 0, suffix = "", duration = 1.8 }: CounterProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrapRef, { margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = numRef.current;
    if (!node) return;
    if (reduce) {
      node.textContent = String(to);
      return;
    }
    if (!inView) {
      // Off screen: park at the start value, ready for the next entry.
      node.textContent = String(from);
      return;
    }
    const controls = animate(from, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, from, to, duration]);

  return (
    <span ref={wrapRef}>
      <span className="sr-only">{`${to}${suffix}`}</span>
      <span ref={numRef} aria-hidden="true" className="tabular-nums">
        {to}
      </span>
      {suffix && (
        <span aria-hidden="true" className="text-solar-500">
          {suffix}
        </span>
      )}
    </span>
  );
}
