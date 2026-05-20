import { useEffect, useLayoutEffect } from "react";

/** SSR-safe layout effect — use for GSAP setup inside client components. */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
