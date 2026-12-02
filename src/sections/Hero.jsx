import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Sparkles, ArrowRight, Code2 } from 'lucide-react';
import HeroScene from '../three/HeroScene';
import { portfolioData } from '../data/portfolioData';
import { animateHeroEntrance } from '../animations/gsapAnimations';
import { useReducedMotion } from '../hooks/useReducedMotion';

const isConfiguredUrl = (val) => val && !val.startsWith('[ADD ');

export default function Hero({ onNavigate, scrollProgressRef }) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  const { hero, contact } = portfolioData;
  const hasGithub = isConfiguredUrl(contact.github);
  const hasLinkedin = isConfiguredUrl(contact.linkedin);
  const hasLeetcode = isConfiguredUrl(contact.leetcode);

  useEffect(() => {
    const cleanup = animateHeroEntrance(containerRef.current, reducedMotion);
    return cleanup;
  }, [reducedMotion]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % hero.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [hero.roles.length]);

  const handleResumeQuickAction = async () => {
    try {
      const res = await fetch(portfolioData.resume.pdfPath, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('pdf')) {
        const a = document.createElement('a');
        a.href = portfolioData.resume.pdfPath;
        a.download = portfolioData.resume.fileName;
        a.click();
        return;
      }
    } catch {
      // Fallback to navigating to Resume section where clear status is shown
    }
    onNavigate('resume');
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden cyber-grid-bg"
    >
      {/* Ambient volumetric lighting glows */}
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#FF2638]/12 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-[#1769FF]/14 blur-[150px] pointer-events-none" />

      {/* Full-Bleed 3D Hero Canvas */}
      <div className="absolute inset-0 z-0 opacity-90">
        <HeroScene scrollProgressRef={scrollProgressRef} />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pointer-events-none">
        <div className="lg:col-span-7 space-y-6 pointer-events-auto">
          {/* Identity Badge */}
          <div
            data-hero-badge
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border-[#FF2638]/35"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF2638]" />
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/90">
              {portfolioData.brand.tagline}
            </span>
          </div>

          {/* Character-by-character animated Main Heading */}
          <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl tracking-tight leading-[1.02] text-white uppercase">
            {hero.mainHeading.split('').map((char, idx) => (
              <span
                key={idx}
                data-hero-char
                className={`inline-block ${char === ' ' ? 'w-3 sm:w-4' : ''} ${
                  idx >= 8 ? 'text-gradient-dual' : ''
                }`}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>

          {/* Second Heading */}
          <h2
            data-hero-reveal
            className="font-heading text-lg sm:text-2xl font-bold tracking-[0.18em] text-[#00D9FF]"
          >
            {hero.secondHeading}
          </h2>

          {/* Dynamic Role Switcher */}
          <div data-hero-reveal className="flex items-center min-h-[36px]">
            <div className="relative overflow-hidden h-8 flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={hero.roles[roleIndex]}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="font-mono text-sm sm:text-base font-semibold text-white px-3 py-1 rounded-md bg-white/[0.06] border border-[#1769FF]/40 shadow-[0_0_20px_rgba(23,105,255,0.2)]"
                >
                  {hero.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Subtitle */}
          <p
            data-hero-reveal
            className="max-w-xl text-base sm:text-lg text-softgrey leading-relaxed"
          >
            {hero.subtitle}
          </p>

          {/* CTA Buttons & Social Icons */}
          <div data-hero-reveal className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF2638] to-[#1769FF] font-heading text-sm font-semibold tracking-wide text-white shadow-[0_0_30px_rgba(255,38,56,0.35)] hover:shadow-[0_0_40px_rgba(23,105,255,0.55)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={handleResumeQuickAction}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl glass-panel border-white/15 hover:border-[#00D9FF]/60 font-heading text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4 text-[#00D9FF]" />
              <span>Download Resume</span>
            </button>

            <div className="flex items-center gap-2.5">
              {hasGithub ? (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-3.5 rounded-xl glass-panel border-white/15 hover:border-[#1769FF]/70 text-white/80 hover:text-white transition-all hover:-translate-y-0.5"
                >
                  <Github className="w-5 h-5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  title="Add GitHub profile URL in src/data/portfolioData.js"
                  aria-label="GitHub profile placeholder"
                  className="p-3.5 rounded-xl glass-panel border-white/15 hover:border-[#1769FF]/70 text-white/80 hover:text-white transition-all hover:-translate-y-0.5"
                >
                  <Github className="w-5 h-5" />
                </button>
              )}

              {hasLinkedin ? (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-3.5 rounded-xl glass-panel border-white/15 hover:border-[#1769FF]/70 text-white/80 hover:text-white transition-all hover:-translate-y-0.5"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  title="Add LinkedIn URL in src/data/portfolioData.js"
                  aria-label="LinkedIn profile placeholder"
                  className="p-3.5 rounded-xl glass-panel border-white/15 hover:border-[#1769FF]/70 text-white/80 hover:text-white transition-all hover:-translate-y-0.5"
                >
                  <Linkedin className="w-5 h-5" />
                </button>
              )}

              {hasLeetcode && (
                <a
                  href={contact.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode Profile"
                  title="LeetCode — pragadeash"
                  className="p-3.5 rounded-xl glass-panel border-white/15 hover:border-[#FF2638]/70 text-white/80 hover:text-[#00D9FF] transition-all hover:-translate-y-0.5"
                >
                  <Code2 className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right spacer for 3D metallic sphere focal area */}
        <div className="lg:col-span-5 hidden lg:block h-[460px]" />
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-softgrey hover:text-white transition-colors group"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <div className="w-7 h-11 rounded-full border border-white/20 flex items-start justify-center p-1.5 group-hover:border-[#FF2638]/70 transition-colors">
          <ArrowDown className="w-3.5 h-3.5 text-[#00D9FF] animate-bounce" />
        </div>
      </button>
    </section>
  );
}
