"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { defaultViewport, riseInSm, staggerParent } from "@/lib/motion";

type StaggerProps = HTMLMotionProps<"div">;

/** Parent that staggers children with the `<Stagger.Item>` primitive. */
export function Stagger({ children, ...rest }: StaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={staggerParent}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

function Item({ children, ...rest }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={riseInSm} {...rest}>
      {children}
    </motion.div>
  );
}

Stagger.Item = Item;
