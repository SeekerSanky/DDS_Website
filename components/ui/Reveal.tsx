"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Seconds. Use small increments (0.06) to stagger siblings. */
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}

/**
 * Calm scroll reveal: fade up 16px, once, gently.
 *
 * Deliberately restrained — no scale, no bounce, no parallax. Those fight the
 * "calm" brief.
 *
 * Two safety nets:
 *  - `useReducedMotion` short-circuits to a plain element.
 *  - A `<noscript>` rule in the root layout forces `[data-reveal]` visible, so
 *    content is never trapped invisible if JS fails to load.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: RevealProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as];

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
