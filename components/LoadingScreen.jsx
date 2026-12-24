"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    let closeTimeoutId;
    const startTime = window.performance.now();
    const intervalId = window.setInterval(() => {
      const nextProgress = Math.min(
        100,
        Math.floor(((window.performance.now() - startTime) / 900) * 100),
      );
      setProgress(nextProgress);

      if (nextProgress === 100) {
        window.clearInterval(intervalId);
        closeTimeoutId = window.setTimeout(() => setIsLoading(false), 180);
      }
    }, 16);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(closeTimeoutId);
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="portfolio-loader"
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[var(--black)]"
        >
          <div className="text-center">
            <p className="font-display text-7xl font-black uppercase leading-none tracking-[-0.08em] text-[var(--cream)]">
              SUJAL VALSUR<span className="text-[var(--crimson-bright)]">.</span>
            </p>
            <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--cream-subtle)]">
              Loading portfolio
            </p>
            <div
              aria-hidden="true"
              className="mt-5 font-display text-5xl font-bold tabular-nums text-[var(--crimson-bright)]"
            >
              {String(progress).padStart(2, "0")}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
