/** @type {import('tailwindcss').Config} */
import { designTokens } from '@/src/utils/designTokens'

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
        ...designTokens.colors,
        ...designTokens.colors.glass,
        ...designTokens.colors.accent,
        ...designTokens.colors.status,
      },
      boxShadow: {
        ...designTokens.boxShadow,
      },
      backdropBlur: {
        ...designTokens.liquidGlass,
      },
      keyframes: {
        ...designTokens.animation,
      },
      animation: {
        ...designTokens.animation,
      },
    },
  },
  plugins: [],
}