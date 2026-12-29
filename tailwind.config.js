/** @type {import('tailwindcss').Config} */
//
// "Signal" — poster-loud, creator-first.
// The colour is the cyan from Altamash's own logo, used as big flat fields,
// with ink and paper. The creators' videos supply everything else.
//
// Every page section is a "band" (.band-paper / .band-ink / .band-cyan in index.css).
// A band sets three CSS variables, and the old token names follow them:
//   white      -> the band's foreground   (text-white/70 = 70% of the band's text colour)
//   primary    -> the band's accent       (deep cyan on paper, cyan on ink, ink on cyan)
//   navy / navy-mid / navy-light -> the band's background / panel colours
//   deep-teal  -> the band's background (used as text on accent buttons)
// Fixed colours that never change: ink, paper, cyan, snow.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'white':      v('fg'),
        'primary':    v('accent'),
        'ice-cyan':   v('accent'),
        'ocean':      v('accent'),
        'cloud':      v('fg'),
        'deep-teal':  v('bg'),
        'navy':       v('bg'),
        'navy-mid':   v('bg2'),
        'navy-light': v('bg2'),

        'ink':        '#0E0E0C',
        'paper':      '#F1F0EA',
        'cyan':       '#00BCEB',
        'cyan-deep':  '#006F9E',
        'snow':       '#FFFFFF',   // text over photos and video
      },
      fontFamily: {
        heading: ['Archivo', 'system-ui', 'sans-serif'],
        body:    ['Archivo', 'system-ui', 'sans-serif'],
        display: ['Archivo', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '10px',
        '3xl': '12px',
        '4xl': '14px',
        '5xl': '16px',
      },
      backdropBlur: {
        xs: '2px',
        sm: '8px',
        DEFAULT: '16px',
        xl: '24px',
        '2xl': '40px',
      },
      boxShadow: {
        'glass':  'none',
        'panel':  '0 30px 60px -30px rgba(0,0,0,0.45)',
        'card':   'none',
        'glow':   'none',
      },
      animation: {
        'float':    'float 6s ease-in-out infinite',
        'sparkle':  'sparkle 3s ease-in-out infinite',
        'fade-up':  'fadeUp 0.6s ease-out forwards',
        'scroll':   'scrollPulse 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%':      { opacity: '1',   transform: 'scale(1.3)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        scrollPulse: {
          '0%, 100%': { opacity: '0.6', transform: 'translateY(0)' },
          '50%':      { opacity: '1',   transform: 'translateY(6px)' },
        },
      },
    },
  },
  plugins: [],
}
