import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SectionSize = "xs" | "sm" | "md" | "lg" | "xl" | "none";

type SectionProps = HTMLAttributes<HTMLElement> & {
  /** Vertical padding scale — orchestrates page cadence. */
  size?: SectionSize;
  /** Render with a top hairline border for explicit demarcation. */
  divided?: boolean;
};

const sizes: Record<SectionSize, string> = {
  none: "",
  xs: "py-section-xs",
  sm: "py-section-sm",
  md: "py-section",
  lg: "py-section-lg",
  xl: "py-section-xl",
};

/**
 * Vertical-rhythm section. Compose with `<Container>` inside.
 *
 *   <Section size="lg" divided>
 *     <Container>…</Container>
 *   </Section>
 */
export function Section({
  size = "md",
  divided,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      className={cn(sizes[size], divided && "border-t border-border", className)}
      {...rest}
    >
      {children}
    </section>
  );
}
