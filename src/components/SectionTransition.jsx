import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * High-craft 3D Stargate & Cinematic Shutter Transitions when navigating between sections:
 * - camera-dive (Home -> About): 3D depth tunnel + dual iris rings
 * - tech-orbit (About -> Skills): Multi-axis 3D gyroscope orbital rings
 * - horizontal-reveal (Skills -> Projects): 3D hinged perspective wings parting open
 * - card-vault (Projects -> Achievements): 3D rotating holographic vault prism
 * - constellation-pulse (Achievements -> Experience): 3D expanding starlight wave
 * - dossier-unfold (Experience -> Resume): 3D vertical cyber-folio fold
 * - portal-warp (Resume -> Contact / Contact): 3D crimson-blue hyperspace portal rings
 */
export default function SectionTransition({ transitionState }) {
  const { active, profile } = transitionState || {};

  return (
    <AnimatePresence>
      {active && profile && (
        <motion.div
          key={`${profile.mode}-${profile.label}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          style={{ perspective: '1400px' }}
          className="fixed inset-0 z-[80] pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Deep space backdrop veil */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.88 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="absolute inset-0 bg-[#050505]/85 backdrop-blur-md"
          />

          {/* Radial 3D Hyperspace Beams */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0, rotate: 0 }}
            animate={{ scale: 1.35, opacity: 0.55, rotate: 25 }}
            exit={{ scale: 2.4, opacity: 0, rotate: 50 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute w-[680px] h-[680px] rounded-full"
            style={{
              background:
                'repeating-conic-gradient(from 0deg, rgba(255,38,56,0.16) 0deg 4deg, transparent 4deg 18deg, rgba(23,105,255,0.18) 18deg 22deg, transparent 22deg 36deg)',
              WebkitMaskImage: 'radial-gradient(circle, transparent 20%, black 55%, transparent 72%)',
              maskImage: 'radial-gradient(circle, transparent 20%, black 55%, transparent 72%)',
            }}
          />

          {/* Horizontal 3D Hinged Wings (Projects / Dossier) */}
          {(profile.mode === 'horizontal-reveal' || profile.mode === 'dossier-unfold') && (
            <>
              <motion.div
                initial={{ x: '-100%', rotateY: 38 }}
                animate={{ x: '0%', rotateY: 0 }}
                exit={{ x: '-100%', rotateY: -38 }}
                transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-y-0 left-0 w-1/2 origin-left bg-gradient-to-r from-[#050505] via-[#101116]/95 to-[#FF2638]/25 border-r border-[#FF2638]/60 shadow-[0_0_60px_rgba(255,38,56,0.3)]"
              />
              <motion.div
                initial={{ x: '100%', rotateY: -38 }}
                animate={{ x: '0%', rotateY: 0 }}
                exit={{ x: '100%', rotateY: 38 }}
                transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-y-0 right-0 w-1/2 origin-right bg-gradient-to-l from-[#050505] via-[#101116]/95 to-[#1769FF]/25 border-l border-[#1769FF]/60 shadow-[0_0_60px_rgba(23,105,255,0.3)]"
              />
            </>
          )}

          {/* 3D Gyroscope Rings (Skills) */}
          {profile.mode === 'tech-orbit' && (
            <div className="relative flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
              <motion.div
                initial={{ scale: 0.35, rotateX: 70, rotateZ: 0, opacity: 0 }}
                animate={{ scale: 1.25, rotateX: 55, rotateZ: 180, opacity: 1 }}
                exit={{ scale: 2.2, rotateX: 0, rotateZ: 360, opacity: 0 }}
                transition={{ duration: 0.62, ease: 'easeInOut' }}
                className="w-72 h-72 rounded-full border-2 border-dashed border-[#00D9FF]/75 shadow-[0_0_60px_rgba(0,217,255,0.35)]"
              />
              <motion.div
                initial={{ scale: 0.5, rotateY: 70, rotateZ: 0, opacity: 0 }}
                animate={{ scale: 1, rotateY: 45, rotateZ: -180, opacity: 1 }}
                exit={{ scale: 1.8, rotateY: 0, rotateZ: -360, opacity: 0 }}
                transition={{ duration: 0.62, ease: 'easeInOut' }}
                className="absolute w-52 h-52 rounded-full border-2 border-[#FF2638]/80 shadow-[0_0_50px_rgba(255,38,56,0.4)]"
              />
            </div>
          )}

          {/* 3D Crimson-Blue Portal Tunnel (Contact & Camera Warp) */}
          {(profile.mode === 'portal-warp' ||
            profile.mode === 'camera-dive' ||
            profile.mode === 'camera-warp' ||
            profile.mode === 'constellation-pulse') && (
            <div className="relative flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
              {[0, 1, 2, 3].map((ring) => (
                <motion.div
                  key={ring}
                  initial={{ scale: 0.12, rotateX: 35, opacity: 0 }}
                  animate={{
                    scale: 0.75 + ring * 0.42,
                    rotateX: ring % 2 === 0 ? 15 : -15,
                    rotateZ: ring % 2 === 0 ? 90 : -90,
                    opacity: 0.9 - ring * 0.18,
                  }}
                  exit={{ scale: 2.8 + ring * 0.45, rotateX: 0, opacity: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: ring * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute w-56 h-56 rounded-full"
                  style={{
                    border: `2px solid ${
                      ring === 3 ? '#00D9FF' : ring % 2 === 0 ? '#FF2638' : '#1769FF'
                    }`,
                    boxShadow:
                      ring % 2 === 0
                        ? '0 0 55px rgba(255, 38, 56, 0.5)'
                        : '0 0 55px rgba(23, 105, 255, 0.5)',
                  }}
                />
              ))}
            </div>
          )}

          {/* 3D Vault Card Flip (Achievements) */}
          {profile.mode === 'card-vault' && (
            <motion.div
              initial={{ rotateY: -85, rotateX: 25, scale: 0.6, opacity: 0 }}
              animate={{ rotateY: 0, rotateX: 0, scale: 1.05, opacity: 1 }}
              exit={{ rotateY: 85, rotateX: -20, scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="w-80 h-48 rounded-3xl border border-[#FF2638]/60 bg-gradient-to-br from-[#FF2638]/20 via-[#101116]/95 to-[#1769FF]/25 shadow-[0_0_70px_rgba(23,105,255,0.35)]"
            />
          )}

          {/* HUD Transition Label */}
          <motion.div
            initial={{ y: 12, scale: 0.92, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -12, scale: 1.08, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 flex flex-col items-center text-center px-6 py-3 rounded-2xl bg-[#050505]/70 backdrop-blur-md border border-white/10"
          >
            <span className="font-mono text-xs tracking-[0.26em] uppercase text-[#00D9FF]">
              {profile.label}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
