/** @type {import('tailwindcss').Config} */
import tokens from './src/utils/designTokens.ts'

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
        ...tokens.colors,
        aera: {
          indigo: tokens.colors.indigo,
          violet: tokens.colors.violet,
          surface: tokens.colors.surface,
          text: tokens.colors.text,
          accent: tokens.colors.indigo[500],
        },
      },
      boxShadow: {
        'glass': '0 1px 2px rgba(0,0,0,.08), 0 8px 28px rgba(0,0,0,.12)',
        'glass-lg': '0 12px 40px rgba(0,0,0,.18)',
        'glow': '0 0 30px rgba(91,95,240,.18)',
      },
      keyframes: {
        'aera-fade-in': { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        'aera-fade-in': 'aera-fade-in .3s ease-out both',
      },
    },
  },
  plugins: [],
}
