import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Eye, FileText, AlertTriangle, X } from 'lucide-react';
import ResumeScene from '../three/ResumeScene';
import { portfolioData } from '../data/portfolioData';

export default function Resume() {
  const { resume } = portfolioData;
  const [pdfStatus, setPdfStatus] = useState('checking'); // checking | available | missing
  const [viewerOpen, setViewerOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const verifyResumeFile = async () => {
      try {
        const res = await fetch(resume.pdfPath, {
          method: 'HEAD',
          signal: controller.signal,
        });
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.toLowerCase().includes('pdf')) {
          setPdfStatus('available');
        } else {
          setPdfStatus('missing');
        }
      } catch (err) {
        if (err?.name !== 'AbortError') {
          setPdfStatus('missing');
        }
      }
    };

    verifyResumeFile();
    return () => controller.abort();
  }, [resume.pdfPath]);

  return (
    <section
      id="resume"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#101116]/65 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Heading */}
        <div data-section-heading className="space-y-2">
          <span className="font-mono text-xs tracking-[0.28em] text-[#00D9FF] uppercase">
            07 · Resume
          </span>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide text-white uppercase">
            {resume.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: 3D Floating Resume Document */}
          <div className="lg:col-span-6">
            <ResumeScene />
          </div>

          {/* Right: Controls & Honest File Check */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass-panel neon-border-dual p-7 sm:p-8 rounded-3xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-to-br from-[#FF2638]/20 to-[#1769FF]/20 border border-white/10">
                  <FileText className="w-6 h-6 text-[#00D9FF]" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-white">
                    Pragadeash G — Resume
                  </h3>
                  <span className="font-mono text-xs text-softgrey">PDF Document</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-softgrey leading-relaxed">
                View or download my latest resume in PDF format.
              </p>

              {/* Status Banner when PDF is missing */}
              {pdfStatus === 'missing' && (
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#FF2638]/10 border border-[#FF2638]/40 text-sm text-white/90">
                  <AlertTriangle className="w-5 h-5 text-[#FF2638] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-heading font-semibold text-white">
                      Resume PDF Not Placed Yet
                    </div>
                    <p className="text-xs text-softgrey leading-relaxed">
                      Place your real PDF at{' '}
                      <code className="text-white font-mono">public/resume.pdf</code> to enable
                      live viewing and PDF download. No fake resume is generated.
                    </p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                {pdfStatus === 'available' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setViewerOpen(true)}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl glass-panel border-[#00D9FF]/60 hover:bg-[#00D9FF]/15 font-heading text-sm font-semibold text-white transition-all"
                    >
                      <Eye className="w-4 h-4 text-[#00D9FF]" />
                      <span>View Resume</span>
                    </button>

                    <a
                      href={resume.pdfPath}
                      download={resume.fileName}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF2638] to-[#1769FF] font-heading text-sm font-semibold text-white shadow-[0_0_25px_rgba(255,38,56,0.3)] hover:shadow-[0_0_35px_rgba(23,105,255,0.5)] transition-all"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Resume PDF</span>
                    </a>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 font-heading text-sm font-semibold text-white/40 cursor-not-allowed"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Resume</span>
                    </button>

                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 font-heading text-sm font-semibold text-white/40 cursor-not-allowed"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Resume PDF</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inline PDF Viewer Modal (Only opens when real PDF exists) */}
      <AnimatePresence>
        {viewerOpen && pdfStatus === 'available' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewerOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl h-[85vh] rounded-3xl glass-panel neon-border-dual p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between px-2">
                <span className="font-heading text-lg font-semibold text-white">
                  Pragadeash G — Resume Preview
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={resume.pdfPath}
                    download={resume.fileName}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF2638] to-[#1769FF] text-xs font-heading font-semibold text-white"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewerOpen(false)}
                    aria-label="Close resume preview"
                    className="p-2 rounded-xl glass-panel border-white/15 text-softgrey hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <iframe
                src={resume.pdfPath}
                title="Pragadeash G Resume PDF"
                className="w-full flex-1 rounded-2xl border border-white/10 bg-white"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
