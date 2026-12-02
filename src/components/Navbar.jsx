import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../animations/transitions';

function MagneticNavLink({ item, isActive, onNavigate }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <button
      type="button"
      onClick={() => onNavigate(item.id)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`group relative px-3 py-2 text-xs xl:text-sm font-medium tracking-wide transition-all duration-200 rounded-lg ${
        isActive ? 'text-white' : 'text-softgrey hover:text-white'
      }`}
    >
      <span className="relative z-10 flex items-center gap-1.5">
        <span
          className={`font-mono text-[10px] transition-colors ${
            isActive ? 'text-[#FF2638]' : 'text-white/30 group-hover:text-[#00D9FF]'
          }`}
        >
          {item.number}
        </span>
        <span>{item.label}</span>
      </span>

      {/* Active glowing pill & underline */}
      {isActive && (
        <motion.span
          layoutId="activeNavGlow"
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#FF2638]/20 via-[#1769FF]/20 to-[#00D9FF]/15 border border-[#FF2638]/40 shadow-[0_0_20px_rgba(255,38,56,0.22),0_0_20px_rgba(23,105,255,0.2)]"
        />
      )}

      {/* Animated hover underline */}
      <span
        className={`absolute left-3 right-3 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#FF2638] via-[#1769FF] to-[#00D9FF] origin-left transition-transform duration-300 ${
          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
    </button>
  );
}

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'glass-panel border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.7)]'
              : 'bg-[#0a0b10]/55 backdrop-blur-xl border border-white/10'
          }`}
        >
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="Go to top"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF2638]/25 to-[#1769FF]/25 border border-white/15 group-hover:border-[#FF2638]/60 transition-colors">
              <span className="font-display text-lg tracking-wider text-white">
                PG<span className="text-[#FF2638]">.</span>
              </span>
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="font-heading text-xs font-bold tracking-[0.2em] text-white">
                PRAGADEASH G
              </span>
              <span className="font-mono text-[9px] tracking-[0.18em] text-[#00D9FF]">
                FULL STACK // AI // CLOUD
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <MagneticNavLink
                key={item.id}
                item={item}
                isActive={activeSection === item.id}
                onNavigate={handleLinkClick}
              />
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl glass-panel border-white/15 text-white hover:border-[#FF2638]/60 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5 text-[#FF2638]" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 5%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 lg:hidden bg-[#050505]/95 backdrop-blur-2xl flex flex-col justify-center px-8 py-24 overflow-y-auto"
          >
            <div className="absolute top-1/4 -left-16 w-64 h-64 rounded-full bg-[#FF2638]/15 blur-[90px] pointer-events-none" />
            <div className="absolute bottom-1/4 -right-16 w-64 h-64 rounded-full bg-[#1769FF]/15 blur-[90px] pointer-events-none" />

            <div className="relative z-10 flex flex-col gap-3 max-w-md mx-auto w-full">
              <span className="font-mono text-xs tracking-[0.25em] text-[#00D9FF] uppercase mb-2">
                // Navigation Matrix
              </span>
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ x: -24, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35 }}
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex items-center justify-between px-5 py-3.5 rounded-xl border text-left transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-[#FF2638]/20 to-[#1769FF]/20 border-[#FF2638]/60 text-white'
                        : 'bg-white/[0.03] border-white/10 text-softgrey hover:text-white hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs text-[#FF2638]">{item.number}</span>
                      <span className="font-heading text-xl font-semibold">{item.label}</span>
                    </div>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isActive ? 'bg-[#00D9FF] shadow-[0_0_12px_#00D9FF]' : 'bg-white/20'
                      }`}
                    />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
