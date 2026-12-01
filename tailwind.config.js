/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        aera: {
          // Brand accent — controlled indigo/violet, not neon
          50: '#eef1ff',
          100: '#dfe3ff',
          200: '#c4ccff',
          300: '#9ba6ff',
          400: '#7583fb',
          500: '#5b5ff0',
          600: '#4b45d9',
          700: '#3f3aad',
          800: '#37338c',
          900: '#323070',
          950: '#1d1b44',
        },
        surface: {
          dark: '#0b0c10',
          'dark-2': '#101218',
          'dark-3': '#151823',
          light: '#f6f7fa',
          'light-2': '#ffffff',
          'light-3': '#eef0f5',
        },
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.12)',
        'glass-lg': '0 16px 48px rgba(0,0,0,0.18)',
        card: '0 1px 2px rgba(16,24,40,0.06), 0 1px 3px rgba(16,24,40,0.1)',
        'card-dark': '0 0 0 1px rgba(255,255,255,0.06), 0 12px 40px rgba(0,0,0,0.5)',
      },
      backdropBlur: {
        xs: '4px',
      },
      keyframes: {
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.7' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
        shimmer: 'shimmer 1.8s linear infinite',
        'pulse-glow': 'pulse-glow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
