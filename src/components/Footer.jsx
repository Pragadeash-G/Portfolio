import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const isConfiguredValue = (val) => val && !val.startsWith('[ADD ');

export default function Footer({ onNavigate }) {
  const { contact, footer } = portfolioData;
  const hasGithub = isConfiguredValue(contact.github);
  const hasLinkedin = isConfiguredValue(contact.linkedin);
  const hasLeetcode = isConfiguredValue(contact.leetcode);
  const hasEmail = isConfiguredValue(contact.email);

  return (
    <footer className="relative bg-[#050505] pt-12 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated glowing horizontal beam */}
      <div className="mx-auto max-w-7xl mb-10">
        <div className="h-[2px] w-full rounded-full bg-gradient-to-r from-transparent via-[#FF2638] via-50% to-transparent opacity-80 animate-glow-line" />
        <div className="h-[1px] w-3/4 mx-auto -mt-[1px] rounded-full bg-gradient-to-r from-transparent via-[#1769FF] to-transparent opacity-70 blur-[1px]" />
      </div>

      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left space-y-2">
          <div className="flex items-center justify-center md:justify-start gap-2.5">
            <span className="font-display text-2xl tracking-wider text-white">
              PG<span className="text-[#FF2638]">.</span>
            </span>
            <span className="font-mono text-xs tracking-[0.22em] text-softgrey">
              // {portfolioData.brand.name}
            </span>
          </div>
          <p className="font-heading text-sm sm:text-base font-semibold tracking-widest text-white/90">
            {footer.quote}
          </p>
          <p className="font-mono text-xs text-softgrey">{footer.copyright}</p>
        </div>

        <div className="flex items-center gap-3">
          {hasGithub ? (
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-3 rounded-xl glass-panel border-white/10 text-softgrey hover:text-white hover:border-[#1769FF]/60 transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              title="Configure GitHub URL in src/data/portfolioData.js"
              className="p-3 rounded-xl glass-panel border-white/10 text-softgrey hover:text-white hover:border-[#1769FF]/60 transition-all"
            >
              <Github className="w-5 h-5" />
            </button>
          )}

          {hasLinkedin ? (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-3 rounded-xl glass-panel border-white/10 text-softgrey hover:text-white hover:border-[#1769FF]/60 transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              title="Configure LinkedIn URL in src/data/portfolioData.js"
              className="p-3 rounded-xl glass-panel border-white/10 text-softgrey hover:text-white hover:border-[#1769FF]/60 transition-all"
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
              className="p-3 rounded-xl glass-panel border-white/10 text-softgrey hover:text-[#00D9FF] hover:border-[#FF2638]/60 transition-all"
            >
              <Code2 className="w-5 h-5" />
            </a>
          )}

          {hasEmail ? (
            <a
              href={`mailto:${contact.email}`}
              aria-label="Email Pragadeash G"
              className="p-3 rounded-xl glass-panel border-white/10 text-softgrey hover:text-white hover:border-[#FF2638]/60 transition-all"
            >
              <Mail className="w-5 h-5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              aria-label="Go to Contact section"
              className="p-3 rounded-xl glass-panel border-white/10 text-softgrey hover:text-white hover:border-[#FF2638]/60 transition-all"
            >
              <Mail className="w-5 h-5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#FF2638]/20 to-[#1769FF]/20 border border-white/15 hover:border-[#00D9FF]/60 text-xs font-mono uppercase tracking-widest text-white transition-all"
          >
            <span>Top</span>
            <ArrowUp className="w-4 h-4 text-[#00D9FF]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
