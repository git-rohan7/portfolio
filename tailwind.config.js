/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#05070D',
          900: '#080B14',
          800: '#0B0F1B',
          700: '#101627',
          600: '#161D33',
        },
        // Brand
        primary: {
          DEFAULT: '#2563EB',
          light: '#3B82F6',
          dark: '#1D4ED8',
        },
        accent: {
          DEFAULT: '#38BDF8',
          soft: '#7DD3FC',
        },
        ink: {
          DEFAULT: '#F8FAFC',
          muted: '#94A3B8',
          faint: '#5B6478',
        },
        line: 'rgba(148, 163, 184, 0.12)',
      },
      fontFamily: {
        display: ['"Clash Display"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Satoshi"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to bottom, rgba(5,7,13,0) 0%, rgba(5,7,13,1) 100%)',
        'glow-primary':
          'radial-gradient(circle at 50% 0%, rgba(37,99,235,0.18), transparent 60%)',
        'glow-accent':
          'radial-gradient(circle at 50% 50%, rgba(56,189,248,0.12), transparent 70%)',
      },
      boxShadow: {
        card: '0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 40px -20px rgba(0,0,0,0.6)',
        glow: '0 0 0 1px rgba(56,189,248,0.15), 0 0 40px -10px rgba(37,99,235,0.35)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      maxWidth: {
        content: '1240px',
      },
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { opacity: 0.35 },
          '50%': { opacity: 0.9 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
      },
      animation: {
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        blink: 'blink 1s step-start infinite',
      },
    },
  },
  plugins: [],
};
