# NOVA — Frontend Foundation

A premium, motion-ready Next.js foundation built for institutional, cinematic web work. Engineered for performance, restraint, and scale.

---

## Stack

| Layer        | Technology                                  |
| ------------ | ------------------------------------------- |
| Framework    | Next.js 15 · App Router · React 19          |
| Language     | TypeScript (strict + `noUncheckedIndexedAccess`) |
| Styling      | Tailwind CSS 3.4 · CSS variable tokens      |
| Motion (DOM) | Framer Motion 12                            |
| Motion (TL)  | GSAP 3 · ScrollTrigger                      |
| Fonts        | Inter · Instrument Serif · JetBrains Mono (`next/font`) |
| Tooling      | ESLint (flat) · Prettier · Tailwind plugin  |

---

## Folder Architecture

```
nova-frontend/
├── public/                       # static assets (fonts, images, favicons)
├── src/
│   ├── app/                      # App Router — routes, layouts, metadata
│   │   ├── layout.tsx            # root shell + font wiring
│   │   ├── page.tsx              # /
│   │   ├── not-found.tsx
│   │   └── globals.css           # imports tokens + Tailwind layers
│   │
│   ├── components/
│   │   ├── ui/                   # primitives (Button, Container, Section, Eyebrow)
│   │   ├── layout/               # Header, Footer — global chrome
│   │   ├── sections/             # composed page sections (Hero, …)
│   │   └── motion/               # motion-ready primitives (Reveal, Stagger)
│   │
│   ├── lib/
│   │   ├── utils.ts              # cn() — tailwind-merge + clsx
│   │   ├── motion/               # easings, durations, variants, viewport
│   │   └── gsap/                 # client-only GSAP singleton + plugins
│   │
│   ├── hooks/                    # use-reduced-motion, isomorphic layout effect
│   ├── config/                   # site, nav, seo — single source of truth
│   ├── styles/                   # tokens.css (CSS variables)
│   └── types/                    # shared utility types
│
├── tailwind.config.ts            # design system bridged from tokens
├── next.config.ts                # security headers, optimized imports
├── tsconfig.json                 # strict, path aliases (@/*)
└── eslint.config.mjs             # flat config, next/core-web-vitals
```

### Why this shape

- **`app/` stays thin.** Routes do composition only — never business logic, never styling primitives.
- **`components/` splits by *role*, not by feature.** `ui` = primitives, `layout` = chrome, `sections` = page-level compositions, `motion` = motion primitives. Adding a feature does not require restructuring.
- **`lib/` is the engine room.** Pure logic, framework adapters, and motion vocabulary. No JSX.
- **`config/` is data, not code.** Brand strings, nav, SEO. Editable without touching components.
- **`styles/tokens.css` is the design contract.** Tailwind reads it via CSS variables, so changing a brand color updates JS, CSS, and Tailwind utilities simultaneously.

---

## Design Tokens

Tokens live in [`src/styles/tokens.css`](src/styles/tokens.css) as CSS variables and are surfaced through Tailwind via `rgb(var(--token) / <alpha-value>)`.

| Category   | Tokens                                                                |
| ---------- | --------------------------------------------------------------------- |
| Surfaces   | `bg-base`, `bg-subtle`, `bg-elevated`                                  |
| Foreground | `fg`, `fg-muted`, `fg-subtle`                                          |
| Borders    | `border`, `border-strong`                                              |
| Accent     | `accent`, `accent-muted` (warm institutional gold — used sparingly)    |
| Motion     | `duration-{instant,fast,base,slow,slower}` · `ease-{outQuart,outExpo,inOutQuart}` |
| Layout     | `--shell-max`, `--gutter`, `--section-y`                               |

JS-driven motion (Framer, GSAP) reads the same values from [`src/lib/motion/tokens.ts`](src/lib/motion/tokens.ts) — keeping CSS and JS in lockstep.

### Brand palette (default)

- Background `#0A0A0B` — near-black, cinematic
- Foreground `#F4F4F0` — warm white
- Accent `#C7A572` — institutional gold

---

## Motion System

**Philosophy:** restraint. Short distances, expo easing, no bounce, no overshoot. Cinematic = controlled.

### Framer Motion

Reusable variants in [`src/lib/motion/variants.ts`](src/lib/motion/variants.ts):

- `fadeIn` · `riseIn` · `riseInSm` — entry primitives
- `staggerParent` · `staggerParentTight` — list orchestration
- `maskReveal` — clip-path curtain reveal (cinematic, use sparingly)

Prebuilt components in [`src/components/motion/`](src/components/motion/):

```tsx
import { Reveal, Stagger } from "@/components/motion";

<Reveal>…hero block…</Reveal>

<Stagger>
  <Stagger.Item>One</Stagger.Item>
  <Stagger.Item>Two</Stagger.Item>
</Stagger>
```

### GSAP + ScrollTrigger

Single client-side entry point with plugins registered once and institutional defaults applied (`expo.out`, 520ms, no overshoot):

```tsx
"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap/client";
import { useIsomorphicLayoutEffect } from "@/hooks/use-isomorphic-layout-effect";

export function ParallaxImage() {
  const ref = useRef<HTMLDivElement>(null);
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        yPercent: -10,
        scrollTrigger: { trigger: ref.current, scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return <div ref={ref} />;
}
```

### Reduced motion

All animations respect `prefers-reduced-motion` via:
1. A CSS-level kill switch in `globals.css` (zeroes out transitions).
2. A reactive `useReducedMotion()` hook for JS-driven motion.

---

## Configuration System

Everything user-facing lives in `src/config/`:

| File        | Purpose                                          |
| ----------- | ------------------------------------------------ |
| `site.ts`   | Brand name, tagline, contact, social             |
| `nav.ts`    | Primary nav + footer nav, strongly typed         |
| `seo.ts`    | `defaultMetadata` for Next.js, OG/Twitter tags   |

To rebrand or relocate the studio, edit these three files — components consume them by import, never by string literal.

---

## Path Aliases

```ts
import { Button } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { easing } from "@/lib/motion";
```

All aliases are declared in `tsconfig.json` and resolved by Next.js automatically.

---

## Getting Started

```bash
cd nova-frontend
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
npm run typecheck    # strict TS check
npm run lint
npm run build
```

---

## Scalability Notes

**Adding a route.** Drop a folder under `src/app/`. Co-locate route-specific UI with the route only if it is not reusable; otherwise lift it to `components/sections/`.

**Adding a section.** Create `src/components/sections/<Name>.tsx`, export it from `sections/index.ts`. Compose it inside the route's `page.tsx`. Motion primitives (`Reveal`, `Stagger`) absorb 90% of entry animations — reach for raw `motion.*` only when a section needs custom choreography.

**Adding a UI primitive.** Add to `src/components/ui/` with the same shape as `Button` (variants, sizes, polymorphic `as`). Re-export from `ui/index.ts`.

**Theming / re-brand.** Change values in `src/styles/tokens.css` and `src/config/site.ts`. Tailwind, Framer, and GSAP all read from these — no component edits required.

**Performance budget.**
- `framer-motion` and `gsap` are listed in `experimental.optimizePackageImports` — tree-shaken per route.
- Fonts ship via `next/font` (self-hosted, zero layout shift, `display: swap`).
- Images go through `next/image` with AVIF/WebP defaults.
- Security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) ship by default.
- `productionBrowserSourceMaps: false` — no source map leak in production.

**When motion gets heavy.** Split client islands aggressively — wrap motion-heavy components in `"use client"` and keep parents server-rendered. Use GSAP `context()` + `ctx.revert()` for clean teardown on route changes.

**When the team grows.** The `ui` / `layout` / `sections` / `motion` split lets multiple engineers work in parallel without merge collisions. The token system means design decisions land in one file, not fifty.

---

## What's Intentionally Absent

No state library, no form library, no animation library beyond Framer + GSAP, no UI kit. Add them when a real requirement appears — not preemptively. The foundation is the foundation; products grow on top of it.
