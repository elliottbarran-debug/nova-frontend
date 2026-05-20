"use client";

import { useEffect, useState } from "react";

/**
 * Returns true once the user has scrolled past `threshold` pixels.
 * Listens passively with rAF coalescing — single rAF per scroll burst.
 *
 * Used by the navbar to swap from transparent to subtle-surface state.
 */
export function useScrollState(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const evaluate = () => {
      setScrolled(window.scrollY > threshold);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(evaluate);
        ticking = true;
      }
    };

    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
