/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        charcoal: '#101116',
        crimson: '#FF2638',
        electric: '#1769FF',
        cyan: '#00D9FF',
        softgrey: '#A1A1AA',
      },
      fontFamily: {
        display: ['Anton', 'Space Grotesk', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'crimson-glow': '0 0 30px rgba(255, 38, 56, 0.35)',
        'electric-glow': '0 0 30px rgba(23, 105, 255, 0.35)',
        'cyan-glow': '0 0 25px rgba(0, 217, 255, 0.3)',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
