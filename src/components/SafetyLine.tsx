"use client";

import { motion, useScroll } from "framer-motion";

/** Fixed 2px rail that fills with navy as the page scrolls. */
export function SafetyLine() {
  const { scrollYProgress } = useScroll();
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[60] hidden h-[2px] w-full lg:block"
    >
      <motion.div
        className="h-full w-full origin-left bg-safety shadow-[0_0_12px_rgba(16,35,67,0.16)]"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
