import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import SectionTransition from './components/SectionTransition';
import Section3DWrapper from './components/Section3DWrapper';
import ScrollUniverseBackdrop from './three/ScrollUniverseBackdrop';
import Hero from './sections/Hero';
import { initSmoothScroll, getLenis } from './animations/scrollAnimations';
import { SECTION_IDS, getTransitionProfile } from './animations/transitions';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useScrollProgressRef } from './hooks/useScrollProgress';

// Lazy-loaded below-the-fold sections for fast initial paint & code splitting
const About = lazy(() => import('./sections/About'));
const Skills = lazy(() => import('./sections/Skills'));
const Projects = lazy(() => import('./sections/Projects'));
const Achievements = lazy(() => import('./sections/Achievements'));
const Experience = lazy(() => import('./sections/Experience'));
const Resume = lazy(() => import('./sections/Resume'));
const Contact = lazy(() => import('./sections/Contact'));

function SectionFallback() {
  return (
    <div className="py-28 flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-[#FF2638] border-t-[#1769FF] animate-spin" />
    </div>
  );
}

export default function App() {
  const rootRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const scrollProgressRef = useScrollProgressRef();
  const warpRef = useRef(false);
  const [activeSection, setActiveSection] = useState('home');
  const [transitionState, setTransitionState] = useState({ active: false, profile: null });

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const smooth = initSmoothScroll(reducedMotion);

    return () => {
      smooth?.destroy?.();
    };
  }, [reducedMotion]);

  // Track active section in viewport accurately (handles lazy-loaded sections & bottom scroll)
  useEffect(() => {
    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom < 80) {
        setActiveSection('contact');
        return;
      }

      const triggerY = window.innerHeight * 0.36;
      let current = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Distinct cinematic section navigation transition
  const handleNavigate = useCallback(
    (targetId) => {
      const targetEl = document.getElementById(targetId);
      const profile = getTransitionProfile(targetId);
      setActiveSection(targetId);

      if (reducedMotion) {
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'auto' });
        }
        return;
      }

      warpRef.current = true;
      setTransitionState({ active: true, profile });

      // Start smooth scroll mid-transition so destination lands smoothly as overlay clears
      setTimeout(() => {
        const el = document.getElementById(targetId);
        const lenis = getLenis();
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { duration: 0.95, offset: -10 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 180);

      setTimeout(() => {
        warpRef.current = false;
        setTransitionState({ active: false, profile: null });
      }, 580);
    },
    [reducedMotion]
  );

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#050505] text-white">
      <Loader />
      <CustomCursor />
      <ScrollUniverseBackdrop
        scrollProgressRef={scrollProgressRef}
        warpRef={warpRef}
      />
      <SectionTransition transitionState={transitionState} />

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="relative z-10">
        <Hero onNavigate={handleNavigate} scrollProgressRef={scrollProgressRef} />

        <Suspense fallback={<SectionFallback />}>
          <Section3DWrapper mode="fly-land">
            <About />
          </Section3DWrapper>
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Section3DWrapper mode="earth-spin-land">
            <Skills />
          </Section3DWrapper>
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Section3DWrapper mode="orbital-flip-deck">
            <Projects />
          </Section3DWrapper>
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Section3DWrapper mode="trophy-spiral-rise">
            <Achievements />
          </Section3DWrapper>
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Section3DWrapper mode="constellation-orbit-in">
            <Experience />
          </Section3DWrapper>
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Section3DWrapper mode="dossier-book-land">
            <Resume />
          </Section3DWrapper>
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Section3DWrapper mode="portal-hyper-emerge">
            <Contact />
          </Section3DWrapper>
        </Suspense>
      </main>

      <div className="relative z-10">
        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}
