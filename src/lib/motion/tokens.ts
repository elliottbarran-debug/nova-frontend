/**
 * Motion tokens — paired 1:1 with CSS variables in styles/tokens.css.
 * Import these in Framer Motion / GSAP code so motion stays consistent
 * between CSS-driven transitions and JS-driven animations.
 */

export const easing = {
  outQuart: [0.25, 1, 0.5, 1] as const,
  outExpo: [0.16, 1, 0.3, 1] as const,
  inOutQuart: [0.76, 0, 0.24, 1] as const,
} as const;

export const duration = {
  instant: 0.12,
  fast: 0.2,
  base: 0.32,
  slow: 0.52,
  slower: 0.84,
} as const;

export const stagger = {
  tight: 0.04,
  base: 0.08,
  loose: 0.14,
} as const;

export type EasingToken = keyof typeof easing;
export type DurationToken = keyof typeof duration;
