"use client";

import { MotionConfig } from "framer-motion";

/** Respects the user's prefers-reduced-motion setting for every motion component. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
