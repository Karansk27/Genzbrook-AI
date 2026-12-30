"use client";

import { motion } from "motion/react";

/**
 * Word-by-word rise. The full sentence stays available to assistive technology.
 * `immediate` uses pure CSS, so above-the-fold headings never wait for JavaScript.
 */
export function TextReveal({ text, immediate, className }: { text: string; immediate?: boolean; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {/* Visibility is observed on this unclipped wrapper: a fully clipped word never "enters the view". */}
      <motion.span
        aria-hidden="true"
        className="block"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true }}
        transition={{ delayChildren: 0.05, staggerChildren: 0.055 }}
      >
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
              {immediate ? (
                <span className="word-rise inline-block" style={{ animationDelay: `${0.05 + i * 0.06}s` }}>
                  {word}
                </span>
              ) : (
                <motion.span
                  data-reveal
                  className="inline-block"
                  variants={{ hidden: { y: "115%" }, shown: { y: 0 } }}
                  transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {word}
                </motion.span>
              )}
            </span>{" "}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
