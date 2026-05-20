import type { ReactNode } from "react";
import { PageTransition } from "@/components/layout";

/**
 * App Router template — Next remounts this on every navigation,
 * so PageTransition replays its enter animation per route without
 * needing manual `key` plumbing.
 *
 * Templates are intentionally less common than layouts; we use one
 * here purely as the transition host.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
