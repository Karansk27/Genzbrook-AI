"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** A thin brand-coloured line at the top of the page showing how far the visitor has read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[linear-gradient(90deg,#1F7FBF,#2BC4B4)]"
    />
  );
}
