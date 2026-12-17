import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const LEFT_LETTERS = ['I', 'N', 'S'];
const RIGHT_LETTERS = ['C', 'L', 'E'];

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return false;
    return !sessionStorage.getItem('insicle-preloaded');
  });

  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(() => {
      sessionStorage.setItem('insicle-preloaded', '1');
      setVisible(false);
    }, 850);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] bg-white dark:bg-navy-deep flex items-center justify-center p-6"
          aria-hidden="true"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-4 sm:gap-5">
              {LEFT_LETTERS.map((char, idx) => (
                <motion.span
                  key={char}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + idx * 0.05, duration: 0.2 }}
                  className="font-sans font-normal text-2xl sm:text-3xl text-navy dark:text-white"
                >
                  {char}
                </motion.span>
              ))}
            </div>

            <motion.svg
              viewBox="106 2 35 56"
              className="w-7 h-11 sm:w-8 sm:h-12"
              fill="none"
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <defs>
                <mask id="preloaderMask">
                  <rect x="106" y="2" width="35" height="56" fill="white" />
                  <rect x="120" y="19.5" width="4" height="20.5" rx="0.4" fill="black" />
                </mask>
              </defs>
              <path
                mask="url(#preloaderMask)"
                className="fill-navy dark:fill-sky"
                d="M128 4 L130.5 6.2 L133.2 3 L135.5 6.5 L139 4.2 L138 10.5 L125 47.5 L122.2 53.5 L118.8 56.5 L116.5 52.8 L113.2 55.5 L111.5 51.2 L108.2 53.2 L109 47.5 L122 10.5 L125.2 5.5 Z"
              />
            </motion.svg>

            <div className="flex items-center gap-4 sm:gap-5">
              {RIGHT_LETTERS.map((char, idx) => (
                <motion.span
                  key={char}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.05, duration: 0.2 }}
                  className="font-sans font-normal text-2xl sm:text-3xl text-navy dark:text-white"
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
