"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { duration, easing } from "@/lib/motion";

/**
 * Per-route transition.
 *
 * Rendered inside `app/template.tsx`, which Next remounts on every
 * navigation — so the motion plays naturally without manual keys.
 * The transition is intentionally tiny: a 320ms opacity + 8px rise.
 * No exit animation (template-level transitions can't await exits).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.base, ease: easing.outExpo }}
    >
      {children}
    </motion.div>
  );
}
