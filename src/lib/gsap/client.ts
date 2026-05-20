"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Single client-side GSAP entry point.
 * Register plugins exactly once; import this from any client component
 * that needs GSAP/ScrollTrigger.
 */
let registered = false;

if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger);

  // Institutional defaults: short, expo-eased, no overshoot.
  gsap.defaults({
    duration: 0.52,
    ease: "expo.out",
    overwrite: "auto",
  });

  registered = true;
}

export { gsap, ScrollTrigger };
