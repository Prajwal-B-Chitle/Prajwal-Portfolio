/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#08080F',
          soft: '#0F0F1C',
          alt: '#151526',
          border: '#26263D',
        },
        paper: {
          DEFAULT: '#F6F7FB',
          soft: '#FFFFFF',
          alt: '#EDEFF7',
          border: '#DEE1EE',
        },
      },
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        name: ['"Poppins"', 'sans-serif'],
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: 0.55 },
          '50%': { opacity: 0.9 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        twinkle: {
          '0%, 100%': { opacity: 0.15 },
          '50%': { opacity: 0.9 },
        },
        drift: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
          '100%': { transform: 'translateY(0px)' },
        },
        wanderA: {
          '0%, 100%': { transform: 'translate(0px, 0px)', opacity: 0.25 },
          '20%': { transform: 'translate(18px, -14px)', opacity: 0.9 },
          '40%': { transform: 'translate(6px, -30px)', opacity: 0.4 },
          '60%': { transform: 'translate(-22px, -10px)', opacity: 0.95 },
          '80%': { transform: 'translate(-10px, 12px)', opacity: 0.35 },
        },
        wanderB: {
          '0%, 100%': { transform: 'translate(0px, 0px)', opacity: 0.3 },
          '25%': { transform: 'translate(-16px, 10px)', opacity: 0.85 },
          '50%': { transform: 'translate(-4px, 26px)', opacity: 0.4 },
          '75%': { transform: 'translate(20px, 8px)', opacity: 0.9 },
        },
        wanderC: {
          '0%, 100%': { transform: 'translate(0px, 0px)', opacity: 0.2 },
          '30%': { transform: 'translate(12px, 16px)', opacity: 0.8 },
          '55%': { transform: 'translate(-18px, 4px)', opacity: 0.95 },
          '80%': { transform: 'translate(4px, -18px)', opacity: 0.5 },
        },
        glowDrift: {
          '0%, 100%': { transform: 'translate(-50%, -50%) scale(1)', opacity: 0.5 },
          '50%': { transform: 'translate(-50%, -50%) scale(1.15)', opacity: 0.75 },
        },
        rgbGlow: {
          '0%': { borderColor: 'rgba(236, 72, 153, 0.45)', boxShadow: '0 0 12px rgba(236, 72, 153, 0.2)' },
          '25%': { borderColor: 'rgba(59, 130, 246, 0.45)', boxShadow: '0 0 12px rgba(59, 130, 246, 0.2)' },
          '50%': { borderColor: 'rgba(16, 185, 129, 0.45)', boxShadow: '0 0 12px rgba(16, 185, 129, 0.2)' },
          '75%': { borderColor: 'rgba(168, 85, 247, 0.45)', boxShadow: '0 0 12px rgba(168, 85, 247, 0.2)' },
          '100%': { borderColor: 'rgba(236, 72, 153, 0.45)', boxShadow: '0 0 12px rgba(236, 72, 153, 0.2)' },
        },
      },
      animation: {
        blink: 'blink 1s step-start infinite',
        fadeUp: 'fadeUp 0.7s ease-out forwards',
        glowPulse: 'glowPulse 4s ease-in-out infinite',
        marquee: 'marquee 52s linear infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        drift: 'drift 6s ease-in-out infinite',
        wanderA: 'wanderA 7s ease-in-out infinite',
        wanderB: 'wanderB 9s ease-in-out infinite',
        wanderC: 'wanderC 8s ease-in-out infinite',
        glowDrift: 'glowDrift 5s ease-in-out infinite',
        rgbGlow: 'rgbGlow 8s linear infinite',
      },
    },
  },
  plugins: [],
}
