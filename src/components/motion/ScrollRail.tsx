"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { animate, useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

type ScrollRailProps = {
  children: React.ReactNode;
  /** Layout classes for tablet and desktop, where the rail is an ordinary grid. */
  className?: string;
  label: string;
  /** Phones only: content pinned above the row (e.g. a photo slideshow), so the pinned screen is full. */
  lead?: React.ReactNode;
};

const phone = "(max-width: 639.98px)";
function subscribe(cb: () => void) {
  const mq = window.matchMedia(phone);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * On phones, the cards sit in one row that pins on screen and slides sideways
 * as the visitor scrolls down; once the last card is in view the page carries on.
 * A sideways swipe on the row moves it too (and the page with it, so both stay in step).
 * From the sm breakpoint up, and under reduced motion, it is a plain list
 * (reduced motion keeps a native swipe row on phones).
 */
export function ScrollRail({ children, className = "", label, lead }: ScrollRailProps) {
  const isPhone = useSyncExternalStore(subscribe, () => window.matchMedia(phone).matches, () => false);
  const reduce = useReducedMotion();

  if (!isPhone) {
    return (
      <ul aria-label={label} className={className}>
        {children}
      </ul>
    );
  }
  if (reduce) {
    return (
      <>
      {lead && <div className="mb-5">{lead}</div>}
      <ul
        aria-label={label}
        className="no-scrollbar mx-[calc(var(--gutter)*-1)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] pb-1 [&>*]:w-[84%] [&>*]:shrink-0 [&>*]:snap-start"
      >
        {children}
      </ul>
      </>
    );
  }
  return (
    <PinnedRow label={label} lead={lead}>
      {children}
    </PinnedRow>
  );
}

function PinnedRow({ children, label, lead }: { children: React.ReactNode; label: string; lead?: React.ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  // distance: how far the row travels sideways; box: pinned block height; top: where it pins.
  const [size, setSize] = useState({ distance: 0, box: 0, top: 92 });

  useLayoutEffect(() => {
    const list = listRef.current;
    const box = boxRef.current;
    if (!list || !box) return;
    const measure = () => {
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 76;
      const boxH = box.offsetHeight;
      setSize({
        distance: Math.max(0, list.scrollWidth - list.clientWidth),
        box: boxH,
        // Centre the pinned block in the space below the header, never tucked under it.
        top: Math.round(Math.max(header + 16, (window.innerHeight - boxH + header) / 2)),
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // 0 when the row pins, 1 when the last card has slid in: one pixel down moves the row one pixel across.
  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: [`start ${size.top}px`, `end ${size.top + size.box}px`],
  });
  const x = useTransform(scrollYProgress, (p) => -p * size.distance);

  // Sideways swipe: the row's position is driven by page scroll, so a swipe scrolls the page
  // by the same amount. Vertical gestures stay with the browser (touch-action: pan-y).
  const drag = useRef<{ id: number; x0: number; y0: number; s0: number; min: number; max: number; on: boolean; moved: boolean; t: number; lx: number; v: number } | null>(null);
  const fling = useRef<{ stop: () => void } | null>(null);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    const outer = outerRef.current;
    if (!outer) return;
    fling.current?.stop();
    const min = outer.getBoundingClientRect().top + window.scrollY - size.top;
    drag.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, s0: window.scrollY, min, max: min + size.distance, on: false, moved: false, t: e.timeStamp, lx: e.clientX, v: 0 };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.on) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      // Only while the row is pinned; elsewhere a sideways swipe would jump the page.
      if (d.s0 < d.min - 4 || d.s0 > d.max + 4) {
        drag.current = null;
        return;
      }
      d.on = true;
      d.moved = true;
    }
    const dt = Math.max(1, e.timeStamp - d.t);
    d.v = (d.lx - e.clientX) / dt; // px per ms, positive = towards later cards
    d.t = e.timeStamp;
    d.lx = e.clientX;
    window.scrollTo(0, Math.min(d.max, Math.max(d.min, d.s0 - dx)));
  };
  const onPointerEnd = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = d.moved ? { ...d, on: false, id: -1 } : null;
    if (!d.on) return;
    const from = window.scrollY;
    const to = Math.min(d.max, Math.max(d.min, from + d.v * 280));
    if (Math.abs(to - from) > 2) {
      fling.current = animate(from, to, { duration: 0.6, ease: [0.16, 1, 0.3, 1], onUpdate: (y) => window.scrollTo(0, y) });
    }
  };
  // A swipe that started on a card link must not also open it.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current?.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
    drag.current = null;
  };
  useEffect(() => () => fling.current?.stop(), []);

  return (
    <div ref={outerRef} className="relative" style={{ height: size.box ? size.box + size.distance : undefined }}>
      <div ref={boxRef} className="sticky mx-[calc(var(--gutter)*-1)] overflow-x-clip" style={{ top: size.top }}>
        {lead && <div className="mb-4 px-[var(--gutter)]">{lead}</div>}
        <m.ul
          ref={listRef}
          aria-label={label}
          style={{ x, touchAction: "pan-y" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onClickCapture={onClickCapture}
          className="flex gap-3 px-[var(--gutter)] [&>*]:w-[84%] [&>*]:shrink-0"
        >
          {children}
        </m.ul>
        <div aria-hidden="true" className="mx-[var(--gutter)] mt-5 h-[3px] overflow-hidden rounded-full bg-line">
          <m.span className="block h-full origin-left rounded-full bg-forest-800" style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </div>
  );
}
