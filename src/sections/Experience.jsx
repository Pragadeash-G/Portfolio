import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Sparkles, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const CONNECTIONS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [1, 4],
  [1, 5],
  [2, 5],
  [3, 6],
  [4, 5],
  [5, 6],
  [4, 7],
  [7, 8],
  [5, 8],
  [8, 9],
  [6, 9],
];

export default function Experience() {
  const { softSkills, experienceTimeline } = portfolioData;
  const [activeSkill, setActiveSkill] = useState(softSkills[0]);

  const activeIndex = useMemo(
    () => softSkills.findIndex((s) => s.id === activeSkill?.id),
    [softSkills, activeSkill]
  );

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050505]/70 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Heading */}
        <div data-section-heading className="space-y-3">
          <span className="font-mono text-xs tracking-[0.28em] text-[#FF2638] uppercase">
            06 · Experience &amp; Soft Skills
          </span>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide text-white uppercase">
            MORE THAN JUST CODE.
          </h2>
        </div>

        {/* Interactive Soft Skills Constellation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="relative w-full h-[420px] sm:h-[480px] rounded-3xl glass-panel neon-border-dual overflow-hidden p-4">
              {/* Glowing SVG Connections */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {CONNECTIONS.map(([a, b], idx) => {
                  const n1 = softSkills[a];
                  const n2 = softSkills[b];
                  if (!n1 || !n2) return null;
                  const isConnectedToActive = a === activeIndex || b === activeIndex;
                  return (
                    <line
                      key={idx}
                      x1={n1.x}
                      y1={n1.y}
                      x2={n2.x}
                      y2={n2.y}
                      stroke={isConnectedToActive ? '#00D9FF' : 'rgba(255,255,255,0.14)'}
                      strokeWidth={isConnectedToActive ? '0.45' : '0.22'}
                      strokeDasharray={isConnectedToActive ? 'none' : '1.2 1.2'}
                    />
                  );
                })}
              </svg>

              {/* Interactive Nodes (CSS-accelerated hover instead of JS infinite loops) */}
              {softSkills.map((skill) => {
                const isSelected = activeSkill?.id === skill.id;
                const dotColor =
                  skill.accent === 'crimson'
                    ? 'bg-[#FF2638] shadow-[0_0_18px_#FF2638]'
                    : skill.accent === 'cyan'
                      ? 'bg-[#00D9FF] shadow-[0_0_18px_#00D9FF]'
                      : 'bg-[#1769FF] shadow-[0_0_18px_#1769FF]';

                return (
                  <button
                    key={skill.id}
                    type="button"
                    onMouseEnter={() => setActiveSkill(skill)}
                    onClick={() => setActiveSkill(skill)}
                    style={{
                      left: `${skill.x}%`,
                      top: `${skill.y}%`,
                      transform: isSelected
                        ? 'translate(-50%, -50%) scale(1.1)'
                        : 'translate(-50%, -50%) scale(1)',
                    }}
                    className={`absolute z-10 flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${
                      isSelected
                        ? 'bg-[#101116]/95 border-[#00D9FF] text-white shadow-[0_0_24px_rgba(0,217,255,0.35)]'
                        : 'bg-[#0a0b10]/80 border-white/15 text-white/80 hover:border-[#FF2638]/70 hover:text-white'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} />
                    <span className="font-mono text-[10px] sm:text-xs whitespace-nowrap">
                      {skill.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Soft Skill Inspector */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              {activeSkill && (
                <motion.div
                  key={activeSkill.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.22 }}
                  className="glass-panel neon-border-dual p-7 rounded-3xl space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.22em] text-[#00D9FF] uppercase">
                      {activeSkill.category}
                    </span>
                    <Sparkles className="w-5 h-5 text-[#FF2638]" />
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                    {activeSkill.name}
                  </h3>
                  <p className="text-sm sm:text-base text-softgrey leading-relaxed">
                    {activeSkill.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Experience & Activities Timeline */}
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <Briefcase className="w-5 h-5 text-[#1769FF]" />
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              Activities &amp; Milestones
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experienceTimeline.map((entry) => (
              <div
                key={entry.id}
                data-stagger-card
                className="glass-panel p-6 rounded-3xl flex flex-col justify-between space-y-4 border-white/10 hover:border-[#FF2638]/45 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#00D9FF]">
                      {entry.type}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] text-softgrey border border-white/10">
                      {entry.period}
                    </span>
                  </div>

                  <h4 className="font-heading text-xl font-bold text-white">{entry.role}</h4>
                  <p className="font-mono text-xs text-[#FF2638]">{entry.organisation}</p>

                  <ul className="space-y-2 pt-2">
                    {entry.highlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-softgrey">
                        <CheckCircle2 className="w-4 h-4 text-[#1769FF] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
