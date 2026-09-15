"use client";

import { animate, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type AnimatedNumberProps = {
  value: string;
  className?: string;
};

export function AnimatedNumber({ value, className }: AnimatedNumberProps) {
  const match = value.match(/^(.*?)(\d[\d,]*)(.*)$/);
  const hasNumber = Boolean(match);
  const target = Number(match?.[2].replaceAll(",", "") ?? 0);
  const prefix = match?.[1] ?? "";
  const suffix = match?.[3] ?? "";
  const elementRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(elementRef, { once: true, amount: 0.7 });
  const reduceMotion = useReducedMotion();
  const progress = useMotionValue(reduceMotion ? target : 0);
  const [displayValue, setDisplayValue] = useState(reduceMotion ? target : 0);

  useMotionValueEvent(progress, "change", (latest) => setDisplayValue(Math.round(latest)));

  useEffect(() => {
    if (!isInView || !hasNumber) return;
    const controls = animate(progress, target, {
      duration: reduceMotion ? 0 : target > 100 ? 1.25 : 0.9,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [hasNumber, isInView, progress, reduceMotion, target]);

  if (!match) return <span className={className}>{value}</span>;

  return (
    <span ref={elementRef} className={className} aria-label={value}>
      <span aria-hidden="true">{prefix}{displayValue.toLocaleString("en-US")}{suffix}</span>
    </span>
  );
}
