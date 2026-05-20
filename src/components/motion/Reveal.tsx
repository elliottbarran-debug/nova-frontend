"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { defaultViewport, riseIn } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  as?: "div" | "section" | "header" | "footer" | "article";
};

/**
 * Drop-in entry animation. Whole-in-view, once, restrained rise.
 * Use for hero blocks, section headers, hero figures.
 */
export function Reveal({ children, as = "div", ...rest }: RevealProps) {
  const Comp = motion[as];
  return (
    <Comp
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={riseIn}
      {...rest}
    >
      {children}
    </Comp>
  );
}
