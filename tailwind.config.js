/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-instrument)', 'sans-serif'],
        display: ['var(--font-syne)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        brand: {
          green: '#3de8b0',
          'green-hover': '#2ecfa0',
          'green-dark': '#081810',
          blue: '#58a6ff',
          red: '#ff5f6d',
          yellow: '#ffc94a',
          purple: '#b57bee',
        },
        surface: {
          DEFAULT: '#080b10',
          card: '#111820',
          'card-hover': '#182030',
          sidebar: '#0d1117',
          input: '#111820',
        },
        border: {
          DEFAULT: '#1e2d40',
          input: '#243548',
        },
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(10px) scale(0.98)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.2s ease',
        slideUp: 'slideUp 0.25s ease',
      },
    },
  },
  plugins: [],
};
