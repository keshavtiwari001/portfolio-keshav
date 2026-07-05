import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050816',
        surface: '#111827',
        'surface-glass': 'rgba(17, 24, 39, 0.65)',
        neon: {
          green: '#00ff88',
          cyan: '#00e5ff',
          purple: '#8b5cf6',
        },
        'text-main': '#ffffff',
        'text-muted': '#94a3b8',
        'border-subtle': 'rgba(0, 229, 255, 0.15)',
      },
      fontFamily: {
        mono: ['"Fira Code"', 'monospace'],
        sans: ['"Inter"', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(5%, 5%)' },
        },
        blink: {
          '50%': { opacity: '0' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          to: { opacity: '1' },
        },
      },
      animation: {
        float: 'float 10s infinite alternate ease-in-out',
        blink: 'blink 1s step-end infinite',
        fadeIn: 'fadeIn 0.5s ease-in 0.5s forwards',
        fadeInUp: 'fadeInUp 1s forwards',
      },
    },
  },
  plugins: [],
} satisfies Config;
