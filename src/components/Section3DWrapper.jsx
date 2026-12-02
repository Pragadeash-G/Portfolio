import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const CHOREOGRAPHIES = {
  // 02 ABOUT: Flies in from deep 3D space, banks, and lands onto the viewport
  'fly-land': {
    stageFrom: {
      opacity: 0,
      scale: 0.52,
      z: -420,
      y: -110,
      rotateX: 22,
      rotateY: -14,
      rotateZ: -5,
      transformPerspective: 1300,
    },
    duration: 0.92,
    ease: 'power3.out',
    accent: '#FF2638',
    secondary: '#1769FF',
    effect: 'landing-shockwave',
  },

  // 03 SKILLS: Spins around its 3D Y-axis like planet Earth on a 23.4deg tilt and lands
  'earth-spin-land': {
    stageFrom: {
      opacity: 0,
      scale: 0.55,
      z: -380,
      y: 70,
      rotateY: -180,
      rotateZ: -18,
      rotateX: 12,
      transformPerspective: 1400,
    },
    duration: 1.0,
    ease: 'power3.out',
    accent: '#00D9FF',
    secondary: '#1769FF',
    effect: 'orbital-rings',
  },

  // 04 PROJECTS: Swoops from an angled deck and flips upright while cards tumble in
  'orbital-flip-deck': {
    stageFrom: {
      opacity: 0,
      scale: 0.65,
      z: -360,
      y: 85,
      rotateX: -24,
      rotateY: 16,
      transformPerspective: 1400,
    },
    duration: 0.88,
    ease: 'power3.out',
    accent: '#FF2638',
    secondary: '#00D9FF',
    effect: 'split-shutters',
  },

  // 05 ACHIEVEMENTS: Rises in a 3D helical spiral and locks into the Trophy Chamber
  'trophy-spiral-rise': {
    stageFrom: {
      opacity: 0,
      scale: 0.6,
      z: -340,
      y: 130,
      rotateY: 110,
      rotateX: -14,
      transformPerspective: 1400,
    },
    duration: 0.95,
    ease: 'power3.out',
    accent: '#FF2638',
    secondary: '#1769FF',
    effect: 'landing-shockwave',
  },

  // 06 EXPERIENCE: Swings in along a sweeping 3D galaxy curve
  'constellation-orbit-in': {
    stageFrom: {
      opacity: 0,
      scale: 0.62,
      z: -340,
      x: -120,
      rotateY: -35,
      rotateZ: 8,
      transformPerspective: 1400,
    },
    duration: 0.9,
    ease: 'power3.out',
    accent: '#1769FF',
    secondary: '#00D9FF',
    effect: 'orbital-rings',
  },

  // 07 RESUME: Approaches like a 3D holographic dossier tablet and pitches upright
  'dossier-book-land': {
    stageFrom: {
      opacity: 0,
      scale: 0.58,
      z: -360,
      y: 80,
      rotateX: 34,
      rotateY: 22,
      transformPerspective: 1400,
    },
    duration: 0.92,
    ease: 'power3.out',
    accent: '#00D9FF',
    secondary: '#FF2638',
    effect: 'split-shutters',
  },

  // 08 CONTACT: Emerges forward out of the glowing crimson-blue 3D portal tunnel
  'portal-hyper-emerge': {
    stageFrom: {
      opacity: 0,
      scale: 0.48,
      z: -480,
      y: 50,
      rotateZ: -16,
      rotateX: 14,
      transformPerspective: 1300,
    },
    duration: 0.95,
    ease: 'power3.out',
    accent: '#FF2638',
    secondary: '#1769FF',
    effect: 'landing-shockwave',
  },
};

export default function Section3DWrapper({ mode = 'fly-land', children }) {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const shockRingOuterRef = useRef(null);
  const shockRingInnerRef = useRef(null);
  const leftWingRef = useRef(null);
  const rightWingRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const config = CHOREOGRAPHIES[mode] || CHOREOGRAPHIES['fly-land'];

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!wrapper || !stage) return;

    if (reducedMotion) {
      gsap.set(stage, { clearProps: 'all', opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // Set initial deep-3D parked state immediately so downward scroll reveals dramatic arrival
      gsap.set(stage, config.stageFrom);

      const arrivalTl = gsap.timeline({ paused: true });

      arrivalTl.to(stage, {
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        z: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        duration: config.duration,
        ease: config.ease,
        force3D: true,
        clearProps: 'transform',
      });

      // Shockwave / Orbital rings flare as the section lands
      if (shockRingOuterRef.current && shockRingInnerRef.current) {
        arrivalTl
          .fromTo(
            shockRingOuterRef.current,
            { scale: 0.25, opacity: 0.95, rotateX: 68, rotateZ: -120 },
            {
              scale: 2.4,
              opacity: 0,
              rotateX: 55,
              rotateZ: 120,
              duration: 1.3,
              ease: 'power3.out',
            },
            0.05
          )
          .fromTo(
            shockRingInnerRef.current,
            { scale: 0.4, opacity: 0.9, rotateY: 60, rotateZ: 90 },
            {
              scale: 2.0,
              opacity: 0,
              rotateY: 0,
              rotateZ: -90,
              duration: 1.25,
              ease: 'power3.out',
            },
            0.12
          );
      }

      // Split 3D cyber-wings parting open
      if (leftWingRef.current && rightWingRef.current) {
        arrivalTl
          .fromTo(
            leftWingRef.current,
            { xPercent: 0, opacity: 0.85, rotateY: 0 },
            {
              xPercent: -110,
              opacity: 0,
              rotateY: -42,
              duration: 1.05,
              ease: 'power3.inOut',
            },
            0
          )
          .fromTo(
            rightWingRef.current,
            { xPercent: 0, opacity: 0.85, rotateY: 0 },
            {
              xPercent: 110,
              opacity: 0,
              rotateY: 42,
              duration: 1.05,
              ease: 'power3.inOut',
            },
            0
          );
      }

      // Trigger full 3D landing when scrolling down into the section;
      // reset cleanly only when scrolling completely back above it so it replays next scroll-down!
      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top 88%',
        end: 'bottom top',
        onEnter: () => arrivalTl.restart(),
        onEnterBack: () => {
          if (Number(gsap.getProperty(stage, 'opacity')) < 0.9) {
            arrivalTl.restart();
          }
        },
        onLeaveBack: () => {
          arrivalTl.pause(0);
          gsap.set(stage, config.stageFrom);
        },
      });

      // Staggered 3D card tumble inside the section
      const cards = wrapper.querySelectorAll('[data-stagger-card]');
      if (cards.length) {
        gsap.set(cards, {
          opacity: 0,
          y: 65,
          z: -200,
          rotateY: -36,
          rotateX: 18,
          scale: 0.86,
          transformPerspective: 1300,
        });

        const cardsTl = gsap.timeline({ paused: true });
        cardsTl.to(cards, {
          opacity: 1,
          y: 0,
          z: 0,
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
        });

        ScrollTrigger.create({
          trigger: cards[0],
          start: 'top 90%',
          onEnter: () => cardsTl.restart(),
          onEnterBack: () => {
            if (Number(gsap.getProperty(cards[0], 'opacity')) < 0.9) {
              cardsTl.restart();
            }
          },
          onLeaveBack: () => {
            cardsTl.pause(0);
            gsap.set(cards, {
              opacity: 0,
              y: 65,
              z: -200,
              rotateY: -36,
              rotateX: 18,
              scale: 0.86,
              transformPerspective: 1300,
            });
          },
        });
      }
    }, wrapper);

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 90);

    return () => {
      clearTimeout(refreshId);
      ctx.revert();
    };
  }, [config, reducedMotion]);

  return (
    <div
      ref={wrapperRef}
      className="relative"
      style={{ perspective: '1600px', transformStyle: 'preserve-3d' }}
    >
      {/* 3D Landing Shockwave / Wing Effects */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          style={{ perspective: '1400px' }}
        >
          {config.effect === 'split-shutters' ? (
            <>
              <div
                ref={leftWingRef}
                className="absolute inset-y-0 left-0 w-1/2 origin-left bg-gradient-to-r from-[#050505] via-[#101116]/90 to-[#FF2638]/25 border-r border-[#FF2638]/60 shadow-[0_0_60px_rgba(255,38,56,0.3)] opacity-0"
              />
              <div
                ref={rightWingRef}
                className="absolute inset-y-0 right-0 w-1/2 origin-right bg-gradient-to-l from-[#050505] via-[#101116]/90 to-[#1769FF]/25 border-l border-[#1769FF]/60 shadow-[0_0_60px_rgba(23,105,255,0.3)] opacity-0"
              />
            </>
          ) : (
            <div
              className="absolute inset-0 flex items-start justify-center pt-36"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div
                ref={shockRingOuterRef}
                className="w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full opacity-0"
                style={{
                  border: `2px solid ${config.accent}`,
                  boxShadow: `0 0 80px ${config.accent}99, inset 0 0 50px ${config.secondary}66`,
                }}
              />
              <div
                ref={shockRingInnerRef}
                className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border-2 border-dashed opacity-0"
                style={{
                  borderColor: config.secondary,
                  boxShadow: `0 0 50px ${config.secondary}88`,
                }}
              />
            </div>
          )}
        </div>
      )}

      {/* 3D Flying / Spinning / Landing Page Stage */}
      <div
        ref={stageRef}
        className="relative z-10 will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
      </div>
    </div>
  );
}
