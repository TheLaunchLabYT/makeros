import type { Config } from 'tailwindcss'

/** Tailwind preset mapping utilities to tokens.css variables. */
export default {
  content: [],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        sidebar: 'var(--sidebar)',
        'surface-2': 'var(--surface-2)',
        'surface-3': 'var(--surface-3)',
        text: 'var(--text)',
        'text-2': 'var(--text-2)',
        border: 'var(--border)',
        accent: 'rgb(var(--accent-rgb) / <alpha-value>)',
        success: 'var(--success)',
        warning: 'var(--warning)',
        danger: 'var(--danger)',
        info: 'var(--info)',
      },
      borderRadius: { sm: 'var(--radius-sm)', md: 'var(--radius-md)', lg: 'var(--radius-lg)' },
      fontFamily: {
        sans: ['var(--font-sans)'],
        serif: ['var(--font-serif)'],
      },
      fontSize: { '2xs': ['11px', '16px'], xs: ['12px', '16px'], sm: ['13px', '20px'], base: ['14px', '22px'] },
      boxShadow: { pop: 'var(--shadow-pop)' },
      transitionDuration: { hover: '150ms', state: '200ms', page: '250ms' },
      transitionTimingFunction: { DEFAULT: 'cubic-bezier(0.22, 0.61, 0.36, 1)' },
      minHeight: { touch: '40px' },
      minWidth: { touch: '40px' },
      height: { touch: '40px' },
      width: { touch: '40px' },
    },
  },
} satisfies Config
