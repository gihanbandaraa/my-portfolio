"use client";

import { motion, useReducedMotion } from "framer-motion";

type AnimatedHeadingProps = {
  children: string;
  id?: string;
};

export function AnimatedHeading({ children, id }: AnimatedHeadingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.h2
      id={id}
      className="animated-heading"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.65 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.045 } } }}
    >
      {children.split(" ").map((word, index) => (
        <span className="heading-word-mask" key={`${word}-${index}`}>
          <motion.span
            className="heading-word"
            variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : "95%" }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: reduceMotion ? 0.01 : 0.52, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}
