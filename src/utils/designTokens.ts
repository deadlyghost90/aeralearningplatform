/**
 * Aera Learning Platform — Premium Design Tokens
 * Liquid Glass Visual Language
 *
 * These tokens define the sophisticated visual identity for the Aera Learning platform,
 * combining liquid glass effects with premium modern software aesthetics.
 */

export const tokens = {
  // Color Palette — Premium Purple/Indigo Accents on Deep Neutrals
  colors: {
    // Brand accent gradient endpoints
    indigo: {
      50: '#eef1ff',
      100: '#dfe3ff',
      200: '#c4ccff',
      300: '#9ba6ff',
      400: '#7583fb',
      500: '#5b5ff0', // Primary brand accent
      600: '#4b45d9',
      700: '#3f3aad',
      800: '#37338c',
      900: '#323070',
      950: '#1d1b44',
    },
    violet: {
      50: '#f5f3ff',
      100: '#e4e3f7',
      200: '#d0d4e8',
      300: '#a78bfa',
      400: '#8b5cf6',
      500: '#a855f7',
    },

    // Surfaces — Deep neutral backgrounds
    surface: {
      dark: '#0b0c10',
      'dark-2': '#101218',
      'dark-3': '#151823',
      light: '#f6f7fa',
      'light-2': '#ffffff',
      'light-3': '#eef0f5',
    },

    // Surface variants for glass
    glass: {
      // Strong glass with backdrop blur
      strong: 'rgba(11, 12, 16, 0.7)',
      'strong-2': 'rgba(16, 24, 40, 0.7)',
      // Subtle glass
      subtle: 'rgba(246, 247, 250, 0.8)',
      'subtle-2': 'rgba(255, 255, 255, 0.9)',
      // Accent soft
      soft: 'rgba(91, 95, 240, 0.15)',
      soft2: 'rgba(91, 95, 240, 0.1)',
    },

    // Text colors — maintained readability
    text: {
      DEFAULT: '#f8fafc',
      muted: '#98a2b3',
      faint: '#64748b',
    },

    // Accent states
    accent: {
      DEFAULT: 'var(--aera-indigo-500)',
      soft: 'var(--aera-indigo-100)',
      border: 'var(--aera-indigo-300)',
    },

    // Status colors
    status: {
      success: '#34d399',
      warning: '#f59e0b',
      error: '#f87171',
    },
  },

  // Typography Scale
  typography: {
    headingLg: {
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
      fontWeight: 800,
      fontSize: 'xl',
      lineHeight: '1.25',
    },
    headingMd: {
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
      fontWeight: 700,
      fontSize: 'lg',
      lineHeight: '1.3',
    },
    headingSm: {
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
      fontWeight: 600,
      fontSize: 'sm',
      lineHeight: '1.4',
    },
    body: {
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
      fontWeight: 400,
      fontSize: 'base',
      lineHeight: '1.6',
    },
    caption: {
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
      fontWeight: 500,
      fontSize: 'sm',
      lineHeight: '1.5',
    },
  },

  // Liquid Glass Effect Configuration
  liquidGlass: {
    // Base backdrop blur
    blur: '4px',
    'blur-strong': '12px',
    'blur-subtle': '2px',

    // Refraction and specular
    refraction: '0.01',
    specular: 'true',
    bevelDepth: '0.08',
    bevelWidth: '0.15',

    // Shadow
    shadow: 'true',
    'shadow-lg': 'true',

    // Frost
    frost: '0',

    // Border
    border: '1px solid var(--glass-border)',
    'border-strong': '1px solid var(--glass-border-strong)',

    // Elevation
    elevation: '0 1px 2px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.05)',
    'elevation-lg': '0 8px 32px rgba(0,0,0,0.12)',
  },

  // Animation Timing
  animation: {
    'fast': '0.15s ease-out',
    'normal': '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    'slow': '0.5s cubic-bezier(0.4, 0, 0.2, 1)',
    'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    'bounce': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },

  // Z-index layers
  zIndex: {
    base: 10,
    'glass': 50,
    'overlay': 100,
    'modal': 200,
    'dropdown': 300,
    'sticky': 40,
  },
}

// CSS Variables for the design system — these get applied via @layer base
export const cssVariables = `
:root {
  --aera-indigo-50: #eef1ff;
  --aera-indigo-100: #dfe3ff;
  --aera-indigo-200: #c4ccff;
  --aera-indigo-300: #9ba6ff;
  --aera-indigo-400: #7583fb;
  --aera-indigo-500: #5b5ff0;
  --aera-indigo-600: #4b45d9;
  --aera-indigo-700: #3f3aad;
  --aera-indigo-800: #37338c;
  --aera-indigo-900: #323070;
  --aera-indigo-950: #1d1b44;

  --aera-violet-300: #a78bfa;
  --aera-violet-400: #8b5cf6;

  --aera-surface-dark: #0b0c10;
  --aera-surface-dark-2: #101218;
  --aera-surface-dark-3: #151823;
  --aera-surface-light: #f6f7fa;
  --aera-surface-light-2: #ffffff;
  --aera-surface-light-3: #eef0f5;

  --aera-glass-strong: rgba(11, 12, 16, 0.7);
  --aera-glass-strong-2: rgba(16, 24, 40, 0.7);
  --aera-glass-subtle: rgba(246, 247, 250, 0.8);
  --aera-glass-subtle-2: rgba(255, 255, 255, 0.9);
  --aera-glass-soft: rgba(91, 95, 240, 0.15);

  --aera-text-default: #f8fafc;
  --aera-text-muted: #98a2b3;
  --aera-text-faint: #64748b;

  --aera-accent-DEFAULT: #5b5ff0;
  --aera-accent-soft: #dfe3ff;
  --aera-accent-border: #9ba6ff;

  --aera-status-success: #34d399;
  --aera-status-warning: #f59e0b;
  --aera-status-error: #f87171;

  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-full: 9999px;
}

/* Dark mode */
html.dark {
  --aera-surface-dark: #0b0c10;
  --aera-surface-dark-2: #101218;
  --aera-surface-dark-3: #151823;
}

/* Light mode */
html.light {
  --aera-surface-light: #f6f7fa;
  --aera-surface-light-2: #ffffff;
  --aera-surface-light-3: #eef0f5;
}

/* Glass elevation */
.glass-elevated {
  --glass-elevation: 0 1px 2px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.05);
  --glass-elevation-lg: 0 8px 32px rgba(0,0,0,0.12);
}
`

export default tokens