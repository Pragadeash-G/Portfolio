import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Maximize2, X, CheckCircle2, Box } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectGallery from '../three/ProjectGallery';

function ProjectCard3D({ project, onOpenModal }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 11, ry: px * 11 });
  };

  const accentColor =
    project.accent === 'crimson'
      ? 'from-[#FF2638]/30 via-transparent to-[#1769FF]/20'
      : project.accent === 'cyan'
        ? 'from-[#00D9FF]/25 via-transparent to-[#1769FF]/25'
        : 'from-[#1769FF]/30 via-transparent to-[#FF2638]/20';

  return (
    <div
      data-stagger-card
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.25s ease-out',
      }}
      className="group relative flex flex-col justify-between rounded-3xl glass-panel neon-border-dual p-6 sm:p-7 hover:shadow-[0_28px_70px_rgba(0,0,0,0.8),0_0_35px_rgba(255,38,56,0.16),0_0_35px_rgba(23,105,255,0.16)]"
    >
      {/* Top Visual Hologram Header */}
      <div>
        <div
          className={`relative h-44 rounded-2xl overflow-hidden mb-6 bg-gradient-to-br ${accentColor} border border-white/10 p-5 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs tracking-[0.25em] text-[#00D9FF]">
              PROJECT {project.number}
            </span>
            <Box className="w-5 h-5 text-white/70 group-hover:text-[#FF2638] transition-colors" />
          </div>

          {/* Futuristic schematic wireframe visual */}
          <div className="relative flex items-center justify-center my-auto">
            <div className="w-20 h-20 rounded-2xl border border-white/20 rotate-45 flex items-center justify-center group-hover:rotate-90 transition-transform duration-700 bg-black/30 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-lg border border-[#FF2638]/70 -rotate-45 flex items-center justify-center">
                <span className="font-display text-lg text-white">{project.number}</span>
              </div>
            </div>
          </div>

          <span className="font-mono text-[10px] tracking-[0.18em] text-softgrey uppercase">
            {project.category}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-gradient-dual transition-all">
          {project.name}
        </h3>
        <p className="text-sm text-softgrey leading-relaxed mb-5">{project.shortDescription}</p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 font-mono text-[11px] text-white/85"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF2638]/85 to-[#1769FF]/85 hover:from-[#FF2638] hover:to-[#1769FF] text-xs font-heading font-semibold tracking-wide text-white transition-all"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>View Details</span>
        </button>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-panel border-white/15 hover:border-[#00D9FF]/60 text-xs font-heading font-semibold text-white transition-all"
          >
            <Github className="w-3.5 h-3.5 text-[#00D9FF]" />
            <span>GitHub</span>
          </a>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-panel border-white/15 hover:border-[#FF2638]/60 text-xs font-heading font-semibold text-white transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#FF2638]" />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050505]/70 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl space-y-14">
        {/* Heading */}
        <div data-section-heading className="space-y-2">
          <span className="font-mono text-xs tracking-[0.28em] text-[#FF2638] uppercase">
            04 · Projects
          </span>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide text-white uppercase">
            THINGS I&apos;VE BUILT.
          </h2>
        </div>

        {/* 3D Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              onOpenModal={(proj) => setSelectedProject(proj)}
            />
          ))}
        </div>
      </div>

      {/* Animated Full-Screen Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-6 bg-[#050505]/90 backdrop-blur-xl overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 16, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl glass-panel neon-border-dual p-6 sm:p-8 lg:p-10 my-auto max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 p-2.5 rounded-xl glass-panel border-white/15 text-softgrey hover:text-white hover:border-[#FF2638]/60 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                <div className="space-y-2 pr-10">
                  <span className="font-mono text-xs tracking-[0.25em] text-[#00D9FF] uppercase">
                    PROJECT {selectedProject.number} // {selectedProject.category}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl tracking-wide text-white uppercase">
                    {selectedProject.name}
                  </h3>
                </div>

                {/* Live Interactive 3D Project Core */}
                <ProjectGallery activeProject={selectedProject} />

                <p className="text-base text-white/85 leading-relaxed">
                  {selectedProject.fullDescription}
                </p>

                {/* Features */}
                {selectedProject.features?.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-mono text-xs tracking-[0.22em] text-[#FF2638] uppercase">
                      Key Capabilities & Architecture
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedProject.features.map((feat) => (
                        <div
                          key={feat}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white/85"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technologies */}
                <div className="space-y-2.5">
                  <h4 className="font-mono text-xs tracking-[0.22em] text-softgrey uppercase">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/15 font-mono text-xs text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* External Links (only rendered when genuine URL exists) */}
                {(selectedProject.githubUrl || selectedProject.liveUrl) && (
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF2638] to-[#1769FF] text-sm font-heading font-semibold text-white hover:shadow-[0_0_25px_rgba(23,105,255,0.45)] transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>View GitHub Repository</span>
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel border-[#00D9FF]/50 text-sm font-heading font-semibold text-white"
                      >
                        <ExternalLink className="w-4 h-4 text-[#00D9FF]" />
                        <span>Open Live Demo</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
