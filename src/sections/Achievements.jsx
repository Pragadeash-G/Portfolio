import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Calendar, Building2, FileImage, Sparkles, Edit3 } from 'lucide-react';
import TrophyScene from '../three/TrophyScene';
import { achievements, certifications, achievementCategories } from '../data/achievements';

export default function Achievements() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeAchievement, setActiveAchievement] = useState(achievements[0]);
  const [previewCert, setPreviewCert] = useState(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return achievements;
    if (selectedCategory === 'Certificates') {
      return [];
    }
    return achievements.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="achievements"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#101116]/55 overflow-x-clip"
    >
      <div className="absolute -top-24 left-1/3 w-96 h-96 rounded-full bg-[#FF2638]/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#1769FF]/12 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl space-y-12 relative z-10">
        {/* Section Heading */}
        <div data-section-heading className="space-y-2">
          <span className="font-mono text-xs tracking-[0.28em] text-[#00D9FF] uppercase">
            05 · Achievements
          </span>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide text-white uppercase">
            PROOF OF PASSION.
          </h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2.5">
          {achievementCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl font-mono text-xs tracking-wider uppercase transition-all border ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#FF2638]/25 to-[#1769FF]/25 border-[#FF2638]/60 text-white'
                  : 'glass-panel border-white/10 text-softgrey hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3D Trophy Chamber + Award Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 3D Trophy Showcase */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            <TrophyScene activeAchievement={activeAchievement} />

            {activeAchievement && (
              <div className="glass-panel p-5 rounded-2xl border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#FF2638] uppercase">
                    {activeAchievement.code}
                  </span>
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[#00D9FF] border border-white/10">
                    {activeAchievement.metricValue}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-white">
                  {activeAchievement.title}
                </h3>
                <p className="text-xs sm:text-sm text-softgrey leading-relaxed">
                  {activeAchievement.description}
                </p>
              </div>
            )}
          </div>

          {/* Right: Achievement Cards & Timeline */}
          <div className="lg:col-span-7 space-y-5">
            {filtered.length > 0 ? (
              filtered.map((item, idx) => {
                const isSelected = activeAchievement?.id === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    onClick={() => setActiveAchievement(item)}
                    onMouseEnter={() => setActiveAchievement(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveAchievement(item);
                      }
                    }}
                    className={`group cursor-pointer p-6 rounded-3xl transition-all duration-300 ${
                      isSelected
                        ? 'glass-panel neon-border-dual shadow-[0_20px_50px_rgba(255,38,56,0.14)]'
                        : 'glass-panel border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <Award
                          className={`w-5 h-5 ${
                            item.accent === 'crimson'
                              ? 'text-[#FF2638]'
                              : item.accent === 'cyan'
                                ? 'text-[#00D9FF]'
                                : 'text-[#1769FF]'
                          }`}
                        />
                        <span className="font-mono text-xs tracking-[0.2em] text-[#00D9FF] uppercase">
                          {item.badge}
                        </span>
                      </div>
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-white">
                        {item.metricLabel}: {item.metricValue}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-2">
                      {item.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-softgrey mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#1769FF]" />
                        {item.institution}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#FF2638]" />
                        {item.date}
                      </span>
                    </div>

                    <p className="text-sm text-white/80 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                      <span className="font-mono text-[11px] text-softgrey">
                        {item.category}
                      </span>

                      {item.certificateImage && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewCert(item);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1769FF]/20 border border-[#1769FF]/50 text-xs font-mono text-white hover:bg-[#1769FF]/35 transition-colors"
                        >
                          <FileImage className="w-3.5 h-3.5 text-[#00D9FF]" />
                          <span>View Certificate</span>
                        </button>
                      )}
                    </div>

                    {item.isEditable && (
                      <div className="mt-3 flex items-start gap-2 p-3 rounded-xl bg-[#00D9FF]/5 border border-[#00D9FF]/25 text-xs text-[#00D9FF]">
                        <Edit3 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{item.editableHint}</span>
                      </div>
                    )}
                  </motion.div>
                );
              })
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.22em] text-[#00D9FF] uppercase">
                    Verified Certifications // {certifications.length} Credentials
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="glass-panel p-5 rounded-2xl border-white/10 hover:border-[#00D9FF]/50 transition-colors space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-widest uppercase text-[#FF2638]">
                          {cert.issuer}
                        </span>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-white/[0.05] text-[#00D9FF] border border-white/10">
                          {cert.year}
                        </span>
                      </div>
                      <h4 className="font-heading text-lg font-bold text-white">{cert.title}</h4>
                      <p className="text-xs text-softgrey">{cert.credentialNote}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Verified Certifications Strip (Visible under All & Certificates) */}
        {selectedCategory === 'All' && (
          <div className="space-y-5 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[#00D9FF]" />
                <h3 className="font-heading text-2xl font-bold text-white">
                  Verified Certifications
                </h3>
              </div>
              <span className="font-mono text-xs text-softgrey">
                {certifications.length} Credentials Listed
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="glass-panel p-4 rounded-2xl border-white/10 hover:border-[#1769FF]/50 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-wider uppercase text-[#00D9FF] truncate">
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-[10px] text-softgrey shrink-0">
                      {cert.year}
                    </span>
                  </div>
                  <h4 className="font-heading text-sm font-bold text-white">{cert.title}</h4>
                  <p className="text-xs text-softgrey">{cert.credentialNote}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Certificate Image Lightbox Modal */}
      <AnimatePresence>
        {previewCert && previewCert.certificateImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full glass-panel neon-border-dual p-4 rounded-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading text-lg font-semibold text-white">
                  {previewCert.title} — Certificate
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="px-3 py-1 rounded-lg bg-white/10 text-xs font-mono text-white"
                >
                  Close
                </button>
              </div>
              <img
                src={previewCert.certificateImage}
                alt={`${previewCert.title} certificate`}
                className="w-full max-h-[75vh] object-contain rounded-xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
