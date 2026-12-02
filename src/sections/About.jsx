import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Lightbulb, MapPin, GraduationCap, User, Sparkles } from 'lucide-react';
import AboutFrameScene from '../three/AboutFrameScene';
import { portfolioData } from '../data/portfolioData';

const cardIcons = {
  Developer: Code2,
  'Problem Solver': Cpu,
  Innovator: Lightbulb,
};

function TiltInfoCard({ card }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = cardIcons[card.title] || Code2;

  const accentBorder =
    card.accent === 'crimson'
      ? 'hover:border-[#FF2638]/60'
      : card.accent === 'cyan'
        ? 'hover:border-[#00D9FF]/60'
        : 'hover:border-[#1769FF]/60';

  const iconColor =
    card.accent === 'crimson'
      ? 'text-[#FF2638]'
      : card.accent === 'cyan'
        ? 'text-[#00D9FF]'
        : 'text-[#1769FF]';

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 14, ry: px * 14 });
  };

  return (
    <div
      data-stagger-card
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.25s ease-out',
      }}
      className={`glass-panel p-6 rounded-2xl border-white/10 ${accentBorder} transition-colors`}
    >
      <div className="flex items-center mb-4">
        <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
      </div>
      <h3 className="font-heading text-xl font-bold text-white mb-2">{card.title}</h3>
      <p className="text-sm text-softgrey leading-relaxed">{card.summary}</p>
    </div>
  );
}

export default function About() {
  const { about } = portfolioData;
  const [frameTilt, setFrameTilt] = useState({ rx: 0, ry: 0 });

  const handleFrameMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setFrameTilt({ rx: -py * 12, ry: px * 12 });
  };

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050505]/70 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Section Header */}
        <div data-section-heading className="space-y-2">
          <span className="font-mono text-xs tracking-[0.28em] text-[#FF2638] uppercase">
            02 · About
          </span>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide text-white uppercase">
            {about.heading}
          </h2>
        </div>

        {/* Main 3D Glass Profile Frame + Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Floating 3D Glass Frame */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] sm:min-h-[430px]">
            <AboutFrameScene />

            <div
              onMouseMove={handleFrameMove}
              onMouseLeave={() => setFrameTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `perspective(1000px) rotateX(${frameTilt.rx}deg) rotateY(${frameTilt.ry}deg)`,
                transition: 'transform 0.28s ease-out',
              }}
              className="relative z-10 w-72 sm:w-80 rounded-3xl glass-panel neon-border-dual p-4 shadow-[0_25px_70px_rgba(0,0,0,0.75)]"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-[#101116] to-[#050505] border border-white/10 flex flex-col items-center justify-center text-center">
                {about.profileImage ? (
                  <>
                    <img
                      src={about.profileImage}
                      alt="Pragadeash G"
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-[#1769FF]/10 pointer-events-none" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-xl bg-[#050505]/75 backdrop-blur-md border border-white/10">
                      <span className="font-heading text-xs font-bold tracking-wider text-white">
                        PRAGADEASH G
                      </span>
                      <span className="font-mono text-[10px] text-[#00D9FF]">COIMBATORE, IN</span>
                    </div>
                  </>
                ) : (
                  <div className="p-6 flex flex-col items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#FF2638]/25 via-[#1769FF]/25 to-[#00D9FF]/25 border border-white/20 flex items-center justify-center mb-5 shadow-[0_0_35px_rgba(23,105,255,0.25)]">
                      <User className="w-11 h-11 text-white/80" />
                    </div>
                    <span className="font-display text-2xl tracking-wider text-white mb-1">
                      PRAGADEASH G
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#00D9FF] uppercase mb-4">
                      Profile Photo Placeholder
                    </span>
                    <p className="text-xs text-softgrey leading-relaxed">
                      Place your real photo in{' '}
                      <code className="text-white/90 font-mono">public/images/</code> and set{' '}
                      <code className="text-[#FF2638] font-mono">about.profileImage</code> inside{' '}
                      <code className="text-white/90 font-mono">src/data/portfolioData.js</code>.
                    </p>
                  </div>
                )}

                {/* HUD corner markers */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#FF2638]" />
                <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#1769FF]" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#1769FF]" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#FF2638]" />
              </div>
            </div>
          </div>

          {/* Right: Bio + Structured Info */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              {about.paragraphs.map((text, idx) => (
                <p key={idx} className="text-base sm:text-lg text-white/85 leading-relaxed">
                  {text}
                </p>
              ))}
            </div>

            {/* Key Identity Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {about.details.map((item) => (
                <div
                  key={item.label}
                  className="glass-panel px-4 py-3.5 rounded-xl border-white/10 hover:border-[#1769FF]/45 transition-colors"
                >
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#00D9FF] uppercase mb-1">
                    {item.label === 'Location' ? (
                      <MapPin className="w-3 h-3 text-[#FF2638]" />
                    ) : item.label === 'Education' ? (
                      <GraduationCap className="w-3 h-3 text-[#1769FF]" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-[#00D9FF]" />
                    )}
                    <span>{item.label}</span>
                  </div>
                  <div className="text-sm font-medium text-white">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3D Floating Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {about.floatingCards.map((card) => (
            <TiltInfoCard key={card.title} card={card} />
          ))}
        </div>

        {/* Animated Developer Journey Timeline */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              Developer Journey
            </h3>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#FF2638] before:via-[#1769FF] before:to-[#00D9FF]">
            {about.journeyTimeline.map((step, index) => (
              <motion.div
                key={step.phase}
                data-timeline-node
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative glass-panel glass-panel-hover p-6 rounded-2xl border-white/10"
              >
                <span className="absolute -left-[25px] sm:-left-[33px] top-7 w-3.5 h-3.5 rounded-full bg-[#050505] border-2 border-[#FF2638] shadow-[0_0_12px_#FF2638]" />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#00D9FF]">
                    {step.phase}
                  </span>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/[0.05] text-softgrey border border-white/10">
                    {step.period}
                  </span>
                </div>
                <h4 className="font-heading text-xl font-bold text-white mb-2">{step.title}</h4>
                <p className="text-sm text-softgrey leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
