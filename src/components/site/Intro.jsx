import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { worldState } from '../../world/store';

const GFLOW_EASE = [0.2, 0, 0, 1];

export default function Intro({ onDone }) {
  const [shown, setShown] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!shown) {
      worldState.intro = 1;
      onDone();
      return undefined;
    }

    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    worldState.intro = 0;

    let timer = null;
    let pollTimer = null;
    const started = performance.now();

    const finish = () => {
      worldState.intro = 1;
      onDone();
      setShown(false);
    };

    const checkReady = () => {
      if (worldState.ready || performance.now() - started > 900) {
        timer = window.setTimeout(finish, 250);
      } else {
        pollTimer = window.setTimeout(checkReady, 40);
      }
    };

    const initialTimer = window.setTimeout(checkReady, 600);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(pollTimer);
      window.clearTimeout(initialTimer);
      worldState.intro = 1;
    };
  }, [shown, onDone]);

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          key="gflow-intro"
          className="fixed inset-0 z-[70] bg-[#000000] flex flex-col items-center justify-center pointer-events-none select-none overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.65, ease: GFLOW_EASE }}
          aria-hidden="true"
        >
          {/* Google Flow / Gemini 4-color Spectrum Aurora Halo */}
          <motion.div
            className="absolute w-[420px] h-[420px] rounded-full pointer-events-none"
            initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
            animate={{ opacity: [0.35, 0.65, 0.45], scale: [0.95, 1.08, 1], rotate: 20 }}
            transition={{ duration: 2.2, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
            style={{
              background: 'conic-gradient(from 90deg, rgba(66,133,244,0.28), rgba(155,114,203,0.28), rgba(217,101,112,0.22), rgba(52,168,83,0.18), rgba(66,133,244,0.28))',
              filter: 'blur(54px)',
            }}
          />

          <motion.div
            className="relative flex flex-col items-center gap-6"
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: GFLOW_EASE }}
          >
            <div className="relative p-5 rounded-[28px] bg-[#161718]/80 border border-white/[0.14] backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)]">
              <img
                src="/nebulyx-logo-transparent.png"
                alt="Nebulyx"
                width={68}
                height={95}
                className="w-16 sm:w-[70px] h-auto object-contain drop-shadow-[0_0_24px_rgba(75,136,240,0.45)]"
              />
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <span className="font-display font-medium tracking-[0.24em] text-[15px] sm:text-[17px] text-white uppercase">
                NEBULYX
              </span>
              <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-white/45">
                Studio · Engineering · AI
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
