import { cn } from "@/lib/utils";

type DividerProps = {
  label?: string;
  index?: string;
  className?: string;
};

/**
 * Hairline divider between sections. Optional label (eyebrow-style)
 * floats on the right — used like a chapter marker.
 */
export function Divider({ label, index, className }: DividerProps) {
  if (!label && !index) {
    return <div role="separator" className={cn("hairline", className)} />;
  }

  return (
    <div
      role="separator"
      aria-label={label}
      className={cn("flex items-center gap-4", className)}
    >
      <div className="hairline flex-1" />
      <span className="eyebrow whitespace-nowrap text-fg-subtle">
        {index && <span className="mr-2 tabular-nums">{index}</span>}
        {label}
      </span>
    </div>
  );
}
