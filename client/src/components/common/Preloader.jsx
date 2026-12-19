import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const LETTERS = [
  { char: 'I', x: 18, fromX: 30, delay: 0.62 },
  { char: 'N', x: 52, fromX: 22, delay: 0.52 },
  { char: 'S', x: 86, fromX: 14, delay: 0.42 },
  { char: 'C', x: 158, fromX: -14, delay: 0.42 },
  { char: 'L', x: 192, fromX: -22, delay: 0.52 },
  { char: 'E', x: 226, fromX: -30, delay: 0.62 },
];

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(() => setVisible(false), 1550);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-navy flex flex-col items-center justify-center p-6 overflow-hidden pointer-events-none select-none"
          aria-hidden="true"
        >
          {/* Ambient Royal-Blue Radial Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.35, scale: 1.15 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="absolute w-[420px] h-[420px] rounded-full bg-royal blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Unified Official INSICLE Logo SVG */}
            <svg
              viewBox="0 0 244 58"
              className="w-[260px] sm:w-[340px] md:w-[400px] h-auto overflow-visible"
              fill="none"
            >
              <defs>
                <linearGradient id="introBrushGrad" x1="108" y1="56" x2="140" y2="3" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E5EFF" />
                  <stop offset="55%" stopColor="#4DA3FF" />
                  <stop offset="100%" stopColor="#EAF3FF" />
                </linearGradient>

                {/* Knock out the vertical "I" cleanly inside the slanted brush slash */}
                <mask id="introBrushMask">
                  <rect x="0" y="0" width="244" height="58" fill="white" />
                  <rect x="120" y="19.5" width="4" height="20.5" rx="0.4" fill="black" />
                </mask>

                {/* Diagonal brush wipe reveal clipPath */}
                <clipPath id="introSlashWipe">
                  <motion.rect
                    x="104"
                    y="0"
                    width="40"
                    initial={{ height: 0 }}
                    animate={{ height: 60 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  />
                </clipPath>
              </defs>

              {/* Step 1: Slanted Brush Slash + "I" sweeps in */}
              <g clipPath="url(#introSlashWipe)">
                <motion.path
                  mask="url(#introBrushMask)"
                  fill="url(#introBrushGrad)"
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35 }}
                  d="M128 4 L130.5 6.2 L133.2 3 L135.5 6.5 L139 4.2 L138 10.5 L125 47.5 L122.2 53.5 L118.8 56.5 L116.5 52.8 L113.2 55.5 L111.5 51.2 L108.2 53.2 L109 47.5 L122 10.5 L125.2 5.5 Z"
                />
              </g>

              {/* Step 2: Letters unfold symmetrically outward from the slash */}
              {LETTERS.map((item) => (
                <motion.text
                  key={item.char}
                  x={item.x}
                  y="40"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily="Inter, Sora, sans-serif"
                  fontWeight="400"
                  fontSize="28"
                  initial={{ opacity: 0, x: item.fromX }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: item.delay,
                    duration: 0.36,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {item.char}
                </motion.text>
              ))}
            </svg>

            {/* Step 3: Sleek Accent Rule & Tagline */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.72, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 w-48 sm:w-64 h-[2px] origin-center bg-sky-gradient rounded-full"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.35 }}
              className="mt-3 font-mono text-[10px] sm:text-xs uppercase tracking-[0.28em] text-ice/80 text-center"
            >
              Innovative IT &amp; Digital Solutions
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
