"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";

import { Reveal, useIsPhone } from "@/components/motion/Reveal";

/**
 * How the top card leaves the pile as the visitor scrolls:
 * - fly: thrown off the top-right corner, spinning away
 * - fall: drops off the bottom as if it slipped, gathering speed
 * - shuffle: slides out to the left and tucks back under the pile
 * - rise: lifts off and floats up out of view
 */
export type DeckStyle = "fly" | "fall" | "shuffle" | "rise";

export type DeckCard = {
  key: string;
  content: React.ReactNode;
  /** Card classes on tablet and desktop, where the cards sit in a grid. */
  className: string;
  /** Card classes on phones, where the card must be solid to read as a pile. */
  phoneClassName: string;
};

type CardDeckProps = {
  cards: DeckCard[];
  label: string;
  /** Grid classes for tablet and desktop. */
  className?: string;
  deck?: DeckStyle;
  /** Phones only: content pinned above the pile (e.g. the section photo). */
  lead?: React.ReactNode;
};

/**
 * Phones: the cards sit in an untidy pile that pins on screen; scrolling deals them
 * off one by one in the deck's style, and a sideways swipe on the pile deals the next
 * (or brings the last one back). Tablet and desktop: an ordinary grid. Reduced motion:
 * a plain list.
 */
export function CardDeck({ cards, label, className = "", deck = "fly", lead }: CardDeckProps) {
  const isPhone = useIsPhone();
  const reduce = useReducedMotion();

  if (!isPhone || reduce) {
    return (
      <>
        {isPhone && lead && <div className="mb-5">{lead}</div>}
        <ul aria-label={label} className={isPhone ? "grid gap-3" : className}>
          {cards.map((c, i) => (
            <Reveal as="li" key={c.key} delay={(i % 3) * 0.06} className={isPhone ? c.phoneClassName : c.className}>
              {c.content}
            </Reveal>
          ))}
        </ul>
      </>
    );
  }
  return <Pile cards={cards} label={label} deck={deck} lead={lead} />;
}

/** Scroll travel per card, in pixels. */
const STEP = 360;
/** Each card's own resting tilt in the pile, so it never looks machine-stacked. */
const tilt = [-3.4, 2.6, -1.8, 3.1, -2.5, 1.7, -2.9, 2.1];
const nudge = [-8, 7, -4, 9, -6, 4, -5, 8];

function Pile({ cards, label, deck, lead }: Required<Pick<CardDeckProps, "cards" | "label" | "deck">> & { lead?: React.ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [size, setSize] = useState({ cardH: 0, box: 0, top: 92 });
  const steps = cards.length - 1;

  useLayoutEffect(() => {
    const list = listRef.current;
    const box = boxRef.current;
    if (!list || !box) return;
    const measure = () => {
      const cardH = Math.max(...[...list.children].map((li) => (li as HTMLElement).offsetHeight));
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--chrome-h")) || 76;
      const boxH = box.offsetHeight;
      setSize({
        cardH,
        box: boxH,
        top: Math.round(Math.max(header + 12, (window.innerHeight - boxH + header) / 2)),
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    [...list.children].forEach((li) => ro.observe(li));
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [cards.length]);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: [`start ${size.top}px`, `end ${size.top + size.box}px`],
  });
  // 0 → the first card on top; steps → the last card on top.
  const p = useTransform(scrollYProgress, (v) => v * steps);

  // A sideways swipe deals the next card (or brings the previous one back) by scrolling one step.
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    const outer = outerRef.current;
    if (!s || !outer) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    const start = outer.getBoundingClientRect().top + window.scrollY - size.top;
    const current = Math.round(p.get());
    // Swipe left (or, on the throwing deck, either way) for the next card; right to bring one back.
    const forward = dx < 0 || deck === "fly";
    const next = Math.min(steps, Math.max(0, current + (forward ? 1 : -1)));
    window.scrollTo({ top: start + next * STEP, behavior: "smooth" });
  };

  const [index, setIndex] = useState(0);
  useEffect(() => p.on("change", (v) => setIndex(Math.min(steps, Math.round(v)))), [p, steps]);

  return (
    <div ref={outerRef} className="relative" style={{ height: size.box ? size.box + steps * STEP : undefined }}>
      <div ref={boxRef} className="sticky" style={{ top: size.top }}>
        {lead && <div className="mb-5">{lead}</div>}
        <ul
          ref={listRef}
          aria-label={label}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipe.current = null)}
          className="relative touch-pan-y select-none"
          style={{ height: size.cardH ? size.cardH + 22 : undefined }}
        >
          {cards.map((c, i) => (
            <Card key={c.key} i={i} count={cards.length} p={p} deck={deck} h={size.cardH} className={c.phoneClassName}>
              {c.content}
            </Card>
          ))}
        </ul>
        {/* Where you are in the pile */}
        <div aria-hidden="true" className="mt-5 flex items-center justify-center gap-1.5">
          {cards.map((c, i) => (
            <span
              key={c.key}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-ember-500" : "w-1.5 bg-forest-800/20"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function Card({
  i,
  count,
  p,
  deck,
  h,
  className,
  children,
}: {
  i: number;
  count: number;
  p: MotionValue<number>;
  deck: DeckStyle;
  /** Tallest card's height: every card matches it, so only clean edges show under the top one. */
  h: number;
  className: string;
  children: React.ReactNode;
}) {
  const last = i === count - 1;
  // gone: 0 while the card is in the pile, 1 once it has been dealt away (the last card is never dealt).
  const gone = useTransform(p, (v) => (last ? 0 : clamp01(v - i)));
  // depth: how many cards sit above it (0 = top of the pile).
  const depth = useTransform(p, (v) => Math.max(0, i - v));

  const settle = (d: number) => Math.min(d, 3);

  const x = useTransform([gone, depth] as MotionValue<number>[], ([g, d]: number[]) => {
    const rest = nudge[i % nudge.length] * Math.min(d, 1);
    if (deck === "fly") return `calc(${rest}px + ${g * 135}%)`;
    if (deck === "shuffle") {
      // Out to the left, then back under the pile.
      const out = g < 0.5 ? g * 2 : 2 - g * 2;
      return `calc(${rest}px - ${out * 112}%)`;
    }
    if (deck === "fall") return `calc(${rest}px + ${g * g * 14}%)`;
    return `calc(${rest}px - ${g * 6}%)`;
  });
  const y = useTransform([gone, depth] as MotionValue<number>[], ([g, d]: number[]) => {
    const rest = settle(d) * 11;
    if (deck === "fly") return `calc(${rest}px - ${g * 45}%)`;
    if (deck === "fall") return `calc(${rest}px + ${g * g * 165}%)`;
    if (deck === "rise") return `calc(${rest}px - ${g * g * 150}%)`;
    // Shuffle: tucked cards rest at the back of the pile.
    return `${g >= 0.5 ? (count - 1 - i) * 3 + 30 : rest}px`;
  });
  const rotate = useTransform([gone, depth] as MotionValue<number>[], ([g, d]: number[]) => {
    const rest = tilt[i % tilt.length] * Math.min(d, 1);
    if (deck === "fly") return rest + g * 28;
    if (deck === "fall") return rest + g * g * 22;
    if (deck === "rise") return rest - g * 9;
    return g > 0 ? -10 * (g < 0.5 ? g * 2 : 2 - g * 2) : rest;
  });
  const scale = useTransform([gone, depth] as MotionValue<number>[], ([g, d]: number[]) => {
    if (deck === "shuffle" && g >= 0.5) return 0.9;
    return 1 - settle(d) * 0.04 + (deck === "rise" ? g * 0.04 : 0);
  });
  const opacity = useTransform([gone, depth] as MotionValue<number>[], ([g, d]: number[]) => {
    if (d > 3.2) return 0;
    if (deck === "shuffle") return 1;
    // Falling and rising cards cross the card beneath, so they fade sooner.
    const from = deck === "fly" ? 0.55 : 0.3;
    return 1 - clamp01((g - from) / (1 - from));
  });
  // Top of the pile in front; a dealt card stays in front until it has gone.
  const zIndex = useTransform([gone, depth] as MotionValue<number>[], ([g, d]: number[]) =>
    deck === "shuffle" && g >= 0.5 ? 0 : g > 0 ? 100 + i : 50 - Math.round(d * 10),
  );
  const shadow = useTransform(depth, (d) =>
    d < 0.5 ? "0 22px 40px -26px rgba(6,51,31,0.55)" : "0 10px 24px -20px rgba(6,51,31,0.45)",
  );

  return (
    <m.li
      className={`absolute inset-x-0 top-0 origin-bottom ${className}`}
      style={{ x, y, rotate, scale, opacity, zIndex, boxShadow: shadow, minHeight: h || undefined }}
    >
      {children}
    </m.li>
  );
}
