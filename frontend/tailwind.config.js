/** @type {import('tailwindcss').Config} */

// Every color resolves to a CSS variable defined per theme preset in src/styles/index.css,
// so Dark / Light / all presets work without per-theme overrides. Opacity modifiers
// (e.g. bg-fg/[0.04], border-accent/30) are supported through color-mix().
const token = (name) => `color-mix(in srgb, var(--aria-${name}) calc(<alpha-value> * 100%), transparent)`;

export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: token('canvas'),
        sidebar: token('sidebar'),
        surface: token('surface'),
        elevated: token('elevated'),
        panel: token('surface'),
        card: token('card'),
        fg: {
          DEFAULT: token('text-primary'),
          secondary: token('text-secondary'),
          muted: token('text-muted'),
        },
        line: {
          DEFAULT: token('border'),
          strong: token('border-hover'),
        },
        accent: {
          DEFAULT: token('accent'),
          hover: token('accent-hover'),
          fg: token('on-accent'),
        },
        tier: {
          okf: token('tier-okf'),
          rag: token('tier-rag'),
          live: token('tier-live'),
        },
        // Legacy aliases kept for older markup
        ink: {
          base: token('canvas'),
          surface: token('surface'),
          card: token('card'),
          elevated: token('elevated'),
          hover: token('elevated'),
          secondary: token('text-secondary'),
          muted: token('text-secondary'),
          faint: token('text-muted'),
        },
        warning: {
          DEFAULT: '#EF4444',
        },
      },
      borderRadius: {
        btn: '6px',
        card: '8px',
      },
      fontSize: {
        xs: ['12px', { lineHeight: '16px' }],
        sm: ['14px', { lineHeight: '20px' }],
        base: ['16px', { lineHeight: '24px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        hero: ['40px', { lineHeight: '48px' }],
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        serif: ['var(--font-serif)'],
        mono: ['var(--font-mono)'],
      },
      boxShadow: {
        cardHover: '0 4px 12px rgba(0, 0, 0, 0.3)',
      },
      // Steps used in markup that Tailwind's default scale lacks (previously generated no CSS)
      opacity: {
        12: '0.12',
        18: '0.18',
        92: '0.92',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      // One utility for interactive controls: colors + transform + opacity animate together
      transitionProperty: {
        ui: 'color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
