"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealPattern =
  | "rise"
  | "fade"
  | "slide-left"
  | "slide-right"
  | "scale"
  | "tilt"
  | "drop";

type MotionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "article" | "section" | "footer";
  pattern?: RevealPattern;
};

const revealPatterns = {
  rise: {
    initial: { opacity: 0, y: 34, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  fade: {
    initial: { opacity: 0, filter: "blur(6px)" },
    animate: { opacity: 1, filter: "blur(0px)" },
  },
  "slide-left": {
    initial: { opacity: 0, x: 42, filter: "blur(8px)" },
    animate: { opacity: 1, x: 0, filter: "blur(0px)" },
  },
  "slide-right": {
    initial: { opacity: 0, x: -42, filter: "blur(8px)" },
    animate: { opacity: 1, x: 0, filter: "blur(0px)" },
  },
  scale: {
    initial: { opacity: 0, scale: 0.94, filter: "blur(7px)" },
    animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
  },
  tilt: {
    initial: { opacity: 0, y: 30, rotate: -1.8, filter: "blur(7px)" },
    animate: { opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" },
  },
  drop: {
    initial: { opacity: 0, y: -28, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
} satisfies Record<RevealPattern, { initial: object; animate: object }>;

export function MotionReveal({
  children,
  className,
  delay = 0,
  as = "div",
  pattern = "rise",
}: MotionRevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];
  const reveal = revealPatterns[pattern];

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : reveal.initial}
      whileInView={reduceMotion ? undefined : reveal.animate}
      viewport={{ once: false, amount: 0.18, margin: "0px 0px -8% 0px" }}
      transition={{
        duration: reduceMotion ? 0 : 0.62,
        delay: reduceMotion ? 0 : delay,
        ease: [0.2, 0.82, 0.18, 1],
      }}
    >
      {children}
    </Component>
  );
}
