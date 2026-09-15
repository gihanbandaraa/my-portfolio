"use client";

import { motion, useReducedMotion } from "framer-motion";

const headlineWords = "Full-stack engineer building reliable digital products.".split(" ");

export function HeroPaintTitle() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.h1
      className="hero-title"
      id="hero-title"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.055, delayChildren: 0.12 } },
      }}
    >
      {headlineWords.map((word, index) => (
        <span className="hero-word-mask" key={`${word}-${index}`}>
          <motion.span
            className="hero-word"
            variants={{
              hidden: { opacity: 0, y: reduceMotion ? 0 : "105%" },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: reduceMotion ? 0.01 : 0.62, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}
