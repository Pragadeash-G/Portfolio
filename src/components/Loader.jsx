import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Loader({ onComplete }) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      const t = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 250);
      return () => clearTimeout(t);
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 24 + 14;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 320);
      } else {
        setProgress(Math.floor(current));
      }
    }, 65);

    return () => clearInterval(interval);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="pg-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
          aria-label="Loading portfolio"
        >
          {/* Ambient dual-tone core glow */}
          <div className="absolute w-[340px] h-[340px] rounded-full bg-[#FF2638]/15 blur-[110px] -translate-x-16" />
          <div className="absolute w-[340px] h-[340px] rounded-full bg-[#1769FF]/15 blur-[110px] translate-x-16" />

          <div className="relative flex flex-col items-center gap-6 px-6">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="relative flex items-center justify-center w-24 h-24 rounded-2xl glass-panel neon-border-dual"
            >
              <span className="font-display text-4xl tracking-wider text-white">
                PG<span className="text-[#FF2638]">.</span>
              </span>
            </motion.div>

            <div className="w-64 sm:w-80 space-y-2.5">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-softgrey uppercase">
                <span>Initializing 3D Core</span>
                <span className="text-white">{progress}%</span>
              </div>
              <div className="h-[3px] w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF2638] via-[#1769FF] to-[#00D9FF]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut', duration: 0.15 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
