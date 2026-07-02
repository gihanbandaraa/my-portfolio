"use client";

import { motion, useReducedMotion } from "framer-motion";

const firstName = "Gihan";
const lastName = "Bandara";

export function HeroPaintTitle() {
  const reduceMotion = useReducedMotion();
  const firstLetters = firstName.split("");
  const lastLetters = lastName.split("");
  const letterTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.01, ease: "linear" as const };

  const letterVariants = {
    hidden: { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 8 },
    show: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        ...letterTransition,
        delay: reduceMotion ? 0 : index * 0.085,
      },
    }),
  };

  const cursorVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: [0, 1, 1, 0],
      transition: {
        delay: reduceMotion ? 0 : (firstLetters.length + lastLetters.length) * 0.085 + 0.12,
        duration: reduceMotion ? 0 : 0.8,
        repeat: reduceMotion ? 0 : Infinity,
        repeatDelay: 0.2,
      },
    },
  };

  return (
    <motion.h1
      className="brush-title typewriter-title text-[clamp(4rem,21vw,9rem)] leading-[0.72] text-foreground"
      initial="hidden"
      whileInView="show"
      viewport={{ amount: 0.75, once: false }}
    >
      <span className="typewriter-line text-foreground">
        {firstLetters.map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            custom={index}
            variants={letterVariants}
            className="typewriter-letter"
          >
            {letter}
          </motion.span>
        ))}
      </span>
      <span className="typewriter-line text-primary">
        {lastLetters.map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            custom={firstLetters.length + index}
            variants={letterVariants}
            className="typewriter-letter"
          >
            {letter}
          </motion.span>
        ))}
        <motion.span aria-hidden="true" className="typewriter-cursor" variants={cursorVariants} />
      </span>
    </motion.h1>
  );
}
