import type { Variants } from "framer-motion";
import { duration, easing, stagger } from "./tokens";

/**
 * Reusable Framer Motion variants.
 * Premium = restraint. Short distances, expo easing, no bounce.
 */

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.slow, ease: easing.outExpo },
  },
};

export const riseIn: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: easing.outExpo },
  },
};

export const riseInSm: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: easing.outExpo },
  },
};

export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.base,
      delayChildren: 0.05,
    },
  },
};

export const staggerParentTight: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger.tight },
  },
};

/** Curtain-style mask reveal — cinematic, sparingly used. */
export const maskReveal: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: duration.slower, ease: easing.inOutQuart },
  },
};
