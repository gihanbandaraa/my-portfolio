"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { bootLines } from "@/data/portfolio";
import { useBootSequence } from "@/hooks/use-boot-sequence";

export interface BootSequenceProps {
  onComplete: () => void;
}

export function BootSequence({ onComplete }: Readonly<BootSequenceProps>) {
  const { complete, visibleLines } = useBootSequence();

  useEffect(() => {
    if (complete) {
      onComplete();
    }
  }, [complete, onComplete]);

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-background text-foreground"
          exit={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:44px_44px]" />
          <div className="absolute left-0 right-0 top-0 h-24 animate-scan-line bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
          <motion.div
            className="relative w-[min(620px,calc(100vw-32px))] rounded-lg border border-border/80 bg-background/70 p-6 font-mono shadow-2xl backdrop-blur"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-6 flex items-center justify-between text-xs text-muted-foreground">
              <span>GIHANOS BOOTLOADER</span>
              <span>{Math.round((visibleLines.length / bootLines.length) * 100)}%</span>
            </div>
            <div className="space-y-3">
              {visibleLines.map((line) => (
                <motion.p
                  key={line}
                  className="flex items-center gap-3 text-sm sm:text-base"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_18px_hsl(var(--primary))]" />
                  {line}
                </motion.p>
              ))}
            </div>
            <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full rounded-full bg-primary"
                animate={{ width: `${(visibleLines.length / bootLines.length) * 100}%` }}
                transition={{ duration: 0.45 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
