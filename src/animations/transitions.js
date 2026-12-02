// Distinct cinematic transitions mapped to navigation routes
// Each section transition has its own visual signature & motion choreography.

export const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'achievements',
  'experience',
  'resume',
  'contact',
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', number: '01' },
  { id: 'about', label: 'About', number: '02' },
  { id: 'skills', label: 'Skills', number: '03' },
  { id: 'projects', label: 'Projects', number: '04' },
  { id: 'achievements', label: 'Achievements', number: '05' },
  { id: 'experience', label: 'Experience', number: '06' },
  { id: 'resume', label: 'Resume', number: '07' },
  { id: 'contact', label: 'Contact', number: '08' },
];

export const TRANSITION_PROFILES = {
  home: {
    mode: 'camera-warp',
    label: 'SYSTEM // CORE OVERVIEW',
    accent: '#FF2638',
    secondary: '#1769FF',
    subtitle: 'Re-centering 3D Orbital Camera',
  },
  about: {
    mode: 'camera-dive',
    label: 'SECTOR 02 // IDENTITY MATRIX',
    accent: '#1769FF',
    secondary: '#FF2638',
    subtitle: 'Engaging 3D Camera Depth Shift',
  },
  skills: {
    mode: 'tech-orbit',
    label: 'SECTOR 03 // TECH UNIVERSE',
    accent: '#00D9FF',
    secondary: '#1769FF',
    subtitle: 'Rotating Orbital Technology Rings',
  },
  projects: {
    mode: 'horizontal-reveal',
    label: 'SECTOR 04 // ENGINEERING ARCHIVE',
    accent: '#FF2638',
    secondary: '#00D9FF',
    subtitle: 'Horizontal Cinematic Shutter Reveal',
  },
  achievements: {
    mode: 'card-vault',
    label: 'SECTOR 05 // TROPHY CHAMBER',
    accent: '#FF2638',
    secondary: '#1769FF',
    subtitle: '3D Perspective Vault Transition',
  },
  experience: {
    mode: 'constellation-pulse',
    label: 'SECTOR 06 // NEURAL CONSTELLATION',
    accent: '#1769FF',
    secondary: '#00D9FF',
    subtitle: 'Aligning Soft-Skill Constellation',
  },
  resume: {
    mode: 'dossier-unfold',
    label: 'SECTOR 07 // HOLOGRAPHIC DOSSIER',
    accent: '#00D9FF',
    secondary: '#FF2638',
    subtitle: 'Unfolding 3D Document Frame',
  },
  contact: {
    mode: 'portal-warp',
    label: 'SECTOR 08 // QUANTUM UPLINK',
    accent: '#FF2638',
    secondary: '#1769FF',
    subtitle: 'Opening Glowing Crimson-Blue Portal',
  },
};

export function getTransitionProfile(targetId) {
  return (
    TRANSITION_PROFILES[targetId] || {
      mode: 'camera-warp',
      label: 'NAVIGATING',
      accent: '#FF2638',
      secondary: '#1769FF',
      subtitle: 'Engaging Section Transition',
    }
  );
}
