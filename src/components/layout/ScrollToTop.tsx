"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Lands every page change at the very top.
 *
 * `html { scroll-behavior: smooth }` is wanted for in-page anchors, but it also
 * makes the router's scroll-to-top an animation, which the incoming page's
 * render can interrupt — leaving the visitor part-way down a page they just
 * opened. This forces that one jump to be instant, and leaves anchor links
 * (/contact#quote and the like) alone.
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }, [pathname]);

  return null;
}
