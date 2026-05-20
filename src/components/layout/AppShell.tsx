import type { ReactNode } from "react";
import { Atmosphere } from "./Atmosphere";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

/**
 * Global app shell.
 *
 * Server-rendered composition: Atmosphere + Navbar + main + Footer.
 * The only client islands inside are the navbar's scroll-state hook
 * and the mobile drawer — everything else streams as RSC.
 *
 * Render this in `app/layout.tsx`; routes only return `children`.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Atmosphere />
      <Navbar />
      <main id="main" className="relative flex min-h-[calc(100vh-16rem)] flex-col">
        {children}
      </main>
      <Footer />
    </>
  );
}
