import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

type SectionHeaderProps = {
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "start" | "center";
  className?: string;
};

/**
 * Canonical intro block for every section.
 *
 *   <SectionHeader
 *     index="02"
 *     eyebrow="Servicios"
 *     title="Diseño que rinde."
 *     description="Productos digitales construidos para escalar."
 *   />
 *
 * Keeps section openings tonally identical across the site.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {(index || eyebrow) && (
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
      )}
      <h2 className="text-display-lg font-display text-balance">{title}</h2>
      {description && (
        <p className="max-w-prose text-lg leading-relaxed text-fg-muted">
          {description}
        </p>
      )}
    </header>
  );
}
