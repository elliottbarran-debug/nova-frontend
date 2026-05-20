"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { duration, easing, stagger } from "@/lib/motion";
import { primaryNav } from "@/config/nav";
import { siteConfig } from "@/config/site";

type Props = {
  open: boolean;
  onClose: () => void;
};

const overlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.base, ease: easing.outExpo } },
  exit: { opacity: 0, transition: { duration: duration.fast, ease: easing.outQuart } },
};

const panel = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: duration.slow,
      ease: easing.outExpo,
      staggerChildren: stagger.base,
      delayChildren: 0.08,
    },
  },
  exit: { opacity: 0, transition: { duration: duration.fast, ease: easing.outQuart } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: easing.outExpo } },
  exit: { opacity: 0, transition: { duration: duration.fast } },
};

export function MobileMenu({ open, onClose }: Props) {
  useLockBodyScroll(open);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          className="fixed inset-0 z-50 md:hidden"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={overlay}
        >
          <div className="absolute inset-0 bg-bg-base" onClick={onClose} aria-hidden />

          <motion.div
            className="relative flex h-full flex-col px-gutter pt-24 pb-12"
            variants={panel}
          >
            <nav aria-label="Principal — móvil" className="flex-1">
              <ul className="space-y-6">
                {primaryNav.map((entry, i) => (
                  <motion.li key={entry.href} variants={item}>
                    <Link
                      href={entry.href}
                      onClick={onClose}
                      className="group flex items-baseline justify-between border-b border-border pb-4"
                    >
                      <span className="text-display-md font-display text-fg">{entry.label}</span>
                      <span className="text-eyebrow text-fg-subtle tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div variants={item} className="mt-12 flex items-center justify-between">
              <Link
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="text-sm text-fg-muted hover:text-fg"
              >
                {siteConfig.contact.phone}
              </Link>
              <Link
                href="/contacto"
                onClick={onClose}
                className="inline-flex h-10 items-center rounded-sm bg-fg px-5 text-sm text-bg-base"
              >
                Cotizar
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
