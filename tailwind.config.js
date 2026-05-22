/** @type {import('tailwindcss').Config} */
/* eslint-env node */
/* global module */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#5d5f5f',
        'on-primary': '#ffffff',
        'on-background': '#1b1b1b',
        'surface-container-lowest': '#ffffff',
        'inverse-on-surface': '#f1f1f1',
      },
      fontFamily: {
        'headline-lg': ['Bodoni Moda', 'serif'],
        'label-mono': ['Space Mono', 'monospace'],
        'body-md': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'headline-lg': ['64px', { lineHeight: '1.1', fontWeight: '700' }],
        'headline-lg-mobile': ['40px', { lineHeight: '1.1', fontWeight: '700' }],
        'headline-md': ['32px', { lineHeight: '1.2', fontWeight: '600' }],
        'label-mono': ['12px', { lineHeight: '1.4', letterSpacing: '0.08em' }],
        'body-md': ['16px', { lineHeight: '1.6' }],
      },
    },
  },
  plugins: [],
};
