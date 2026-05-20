import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  size?: "narrow" | "default" | "wide";
};

const sizes = {
  narrow: "max-w-3xl",
  default: "max-w-shell",
  wide: "max-w-none",
} as const;

/** Centered, gutter-aware layout container. */
export function Container({
  as: Comp = "div",
  size = "default",
  className,
  children,
  ...rest
}: ContainerProps) {
  return (
    <Comp className={cn("mx-auto w-full px-gutter", sizes[size], className)} {...rest}>
      {children}
    </Comp>
  );
}
