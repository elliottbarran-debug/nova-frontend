"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  onNavigate?: () => void;
};

/**
 * Active-aware link. Tiny client island so the parent <nav> can
 * stay server-rendered.
 */
export function NavLink({ href, children, className, onNavigate }: NavLinkProps) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative text-sm transition-colors duration-fast ease-out-quart",
        active ? "text-fg" : "text-fg-muted hover:text-fg",
        className,
      )}
    >
      {children}
    </Link>
  );
}
