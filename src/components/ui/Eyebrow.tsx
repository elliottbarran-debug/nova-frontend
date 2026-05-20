import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = HTMLAttributes<HTMLSpanElement> & {
  index?: string;
};

/** Sectional label — small caps, wide tracking. Optional numeral prefix. */
export function Eyebrow({ index, className, children, ...rest }: EyebrowProps) {
  return (
    <span className={cn("eyebrow inline-flex items-center gap-3", className)} {...rest}>
      {index && <span className="text-fg-subtle tabular-nums">{index}</span>}
      <span>{children}</span>
    </span>
  );
}
