import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SportsIntelLogo } from './SportsIntelLogo';

const STORAGE_KEY = 'sportsintel_intro_seen_v1';

export const IntroLoader: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return false;
    try {
      return !window.sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1300);

    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#171C20] px-6 select-none"
          aria-live="polite"
          aria-label="Loading Sports Intel"
        >
          {/* Subtle top/bottom athletic framing hairlines */}
          <div className="pointer-events-none absolute inset-x-0 top-10 mx-auto max-w-6xl px-8 flex items-center justify-between text-[10px] tracking-[0.26em] uppercase text-white/30 font-medium">
            <span>SI // PERFORMANCE SYSTEM</span>
            <span className="tabular-nums">00:01.25</span>
          </div>

          <div className="flex flex-col items-center text-center max-w-md w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <SportsIntelLogo variant="light" size="lg" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-[11px] sm:text-xs font-medium tracking-[0.34em] uppercase text-[#D9D0C3]"
            >
              THE FUTURE OF RECRUITING
            </motion.p>

            {/* Minimal horizontal performance-tracking indicator */}
            <div className="mt-9 w-56 sm:w-64">
              <div className="relative h-[2px] w-full bg-white/12 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full w-full bg-[#F7F7F3]"
                />
                <motion.div
                  initial={{ left: '0%' }}
                  animate={{ left: '100%' }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-2 w-2 bg-[#C66A43]"
                />
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="mt-3 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-white/40"
              >
                <span>VERIFIED TELEMETRY</span>
                <span>INITIALIZING</span>
              </motion.div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-8 text-[11px] tracking-[0.2em] uppercase text-white/40 hover:text-white/80 transition-colors cursor-pointer"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
