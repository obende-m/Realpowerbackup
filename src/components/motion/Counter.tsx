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
 * Counts up once when it enters the viewport. The server HTML carries the
 * final value, so the figure is correct without JavaScript or with reduced motion.
 */
export function Counter({ to, from = 0, suffix = "", duration = 1.8 }: CounterProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrapRef, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const done = useRef(false);

  // Before the figure scrolls into view, park it at the start value.
  useEffect(() => {
    if (reduce || done.current || !numRef.current) return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (rect && rect.top < window.innerHeight) return; // already visible: leave final value until animated
    numRef.current.textContent = String(from);
  }, [reduce, from]);

  useEffect(() => {
    if (!inView || reduce || done.current || !numRef.current) return;
    done.current = true;
    const node = numRef.current;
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
