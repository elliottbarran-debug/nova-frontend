import type { ViewportOptions } from "framer-motion";

/** Shared viewport config — animate once, slightly before entry. */
export const defaultViewport: ViewportOptions = {
  once: true,
  margin: "0px 0px -10% 0px",
  amount: 0.2,
};
