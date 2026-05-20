"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui";
import { primaryNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { useScrollState } from "@/hooks/use-scroll-state";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";
import { MobileMenuToggle } from "./MobileMenuToggle";
import { NavLink } from "./NavLink";

/**
 * Cinematic navbar.
 *
 * Two states:
 *   ── top:      fully transparent, no border, no blur
 *   ── scrolled: subtle surface tint + hairline border, minimal blur
 *
 * Transition is a CSS color/border animation — no JS layout work,
 * no flash. The shell renders once; only this island is client.
 */
export function Navbar() {
  const scrolled = useScrollState(24);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40",
          "transition-[background-color,border-color,backdrop-filter] duration-base ease-out-quart",
          scrolled
            ? "border-b border-border/60 bg-bg-base/70 backdrop-blur-sm"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/"
              aria-label={`${siteConfig.name} — inicio`}
              className="font-display text-base tracking-[0.2em] text-fg transition-colors hover:text-fg/80"
            >
              {siteConfig.name}
            </Link>

            <nav aria-label="Principal" className="hidden md:block">
              <ul className="flex items-center gap-8">
                {primaryNav.map((entry) => (
                  <li key={entry.href}>
                    <NavLink href={entry.href}>{entry.label}</NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden md:flex items-center gap-6">
              <Link
                href="/contacto"
                className={cn(
                  "inline-flex h-9 items-center rounded-sm border px-4 text-sm",
                  "transition-colors duration-fast ease-out-quart",
                  "border-border text-fg hover:border-border-strong hover:bg-bg-subtle",
                )}
              >
                Cotizar
              </Link>
            </div>

            <MobileMenuToggle open={menuOpen} onToggle={() => setMenuOpen((v) => !v)} />
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Spacer so fixed nav never overlaps page content. */}
      <div aria-hidden className="h-16" />
    </>
  );
}
