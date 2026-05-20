"use client";

import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onToggle: () => void;
};

/**
 * Two-line minimal toggle. Animates to an "x" when open.
 * No glow, no fill — institutional restraint.
 */
export function MobileMenuToggle({ open, onToggle }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-label={open ? "Cerrar menú" : "Abrir menú"}
      aria-controls="mobile-menu"
      className="relative -mr-2 flex h-10 w-10 items-center justify-center md:hidden"
    >
      <span className="sr-only">Menú</span>
      <span className="relative block h-3 w-5">
        <span
          className={cn(
            "absolute left-0 right-0 top-0 h-px bg-fg transition-transform duration-base ease-out-quart",
            open && "translate-y-[5px] rotate-45",
          )}
        />
        <span
          className={cn(
            "absolute left-0 right-0 bottom-0 h-px bg-fg transition-transform duration-base ease-out-quart",
            open && "-translate-y-[6px] -rotate-45",
          )}
        />
      </span>
    </button>
  );
}
