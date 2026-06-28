"use client";

import { useEffect, useMemo, useState } from "react";
import { bootLines } from "@/data/portfolio";

export function useBootSequence() {
  const [lineIndex, setLineIndex] = useState(0);
  const [complete, setComplete] = useState(false);
  const visibleLines = useMemo(() => bootLines.slice(0, lineIndex + 1), [lineIndex]);

  useEffect(() => {
    if (lineIndex < bootLines.length - 1) {
      const timer = window.setTimeout(() => setLineIndex((current) => current + 1), 520);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => setComplete(true), 720);
    return () => window.clearTimeout(timer);
  }, [lineIndex]);

  return { complete, visibleLines };
}
