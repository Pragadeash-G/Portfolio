import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu } from 'lucide-react';
import TechnologyOrbit from '../three/TechnologyOrbit';
import { skillCategories, skillsList } from '../data/skills';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState(skillsList[6]); // Default to Python

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return skillsList;
    return skillsList.filter((s) => s.categoryId === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#101116]/60 overflow-hidden"
    >
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-[#1769FF]/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 rounded-full bg-[#FF2638]/10 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl space-y-12 relative z-10">
        {/* Heading */}
        <div data-section-heading className="space-y-2">
          <span className="font-mono text-xs tracking-[0.28em] text-[#00D9FF] uppercase">
            03 · Tech Stack
          </span>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide text-white uppercase">
            MY TECHNOLOGY UNIVERSE.
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl font-mono text-xs tracking-wider uppercase transition-all border ${
              activeCategory === 'all'
                ? 'bg-gradient-to-r from-[#FF2638]/25 to-[#1769FF]/25 border-[#FF2638]/60 text-white shadow-[0_0_20px_rgba(255,38,56,0.2)]'
                : 'glass-panel border-white/10 text-softgrey hover:text-white'
            }`}
          >
            All Stacks ({skillsList.length})
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-mono text-xs tracking-wider uppercase transition-all border ${
                activeCategory === cat.id
                  ? 'bg-[#1769FF]/25 border-[#00D9FF]/70 text-white shadow-[0_0_20px_rgba(0,217,255,0.2)]'
                  : 'glass-panel border-white/10 text-softgrey hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 3D Orbit + Selected Tech Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <TechnologyOrbit
              selectedSkill={selectedSkill}
              activeCategory={activeCategory}
              onSelectSkill={(skill) => setSelectedSkill(skill)}
            />
          </div>

          <div className="lg:col-span-4 space-y-6">
            {/* Selected Technology Inspector Card */}
            <AnimatePresence mode="wait">
              {selectedSkill && (
                <motion.div
                  key={selectedSkill.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="glass-panel neon-border-dual p-6 rounded-3xl space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.22em] uppercase px-3 py-1 rounded-full bg-white/[0.05] border border-white/15 text-[#00D9FF]">
                      {selectedSkill.category}
                    </span>
                    <Cpu className="w-5 h-5 text-[#FF2638]" />
                  </div>

                  <div>
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                        {selectedSkill.name}
                      </h3>
                      <span className="font-mono text-xs text-softgrey">
                        [{selectedSkill.short}]
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-white/80 leading-relaxed">
                      {selectedSkill.description}
                    </p>
                  </div>

                  {typeof selectedSkill.proficiency === 'number' && (
                    <div className="pt-3 border-t border-white/10 space-y-2">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-softgrey uppercase">Proficiency</span>
                        <span className="text-[#00D9FF]">{selectedSkill.proficiency}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${selectedSkill.proficiency}%` }}
                          transition={{ duration: 0.7, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-[#FF2638] via-[#1769FF] to-[#00D9FF]"
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive Technology Constellation Grid */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border-white/10">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono text-xs tracking-[0.22em] text-[#00D9FF] uppercase">
              Technologies
            </span>
            <span className="font-mono text-xs text-softgrey">
              {filteredSkills.length} Total
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {filteredSkills.map((skill) => {
              const isSelected = selectedSkill?.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkill(skill)}
                  className={`group relative p-3.5 rounded-xl border text-left transition-all duration-200 hover:-translate-y-1 ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#FF2638]/20 to-[#1769FF]/25 border-[#00D9FF]/80 shadow-[0_0_24px_rgba(0,217,255,0.2)]'
                      : 'bg-white/[0.03] border-white/10 hover:border-[#FF2638]/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[10px] text-[#00D9FF]">{skill.short}</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isSelected ? 'bg-[#FF2638] shadow-[0_0_8px_#FF2638]' : 'bg-white/25'
                      }`}
                    />
                  </div>
                  <div className="font-heading text-sm font-semibold text-white truncate">
                    {skill.name}
                  </div>
                  <div className="font-mono text-[9px] text-softgrey mt-0.5 truncate">
                    {skill.category}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
