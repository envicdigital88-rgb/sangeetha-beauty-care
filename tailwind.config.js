
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        'luxury-black': '#15100C',
        'luxury-surface': '#1F1812',
        'luxury-card': '#2A211A',
        'gold': '#C9A227',
        'gold-light': '#D4AF37',
        'gold-dark': '#A8821C',
        'cream': '#F5EFE6',
        'cream-muted': '#B8AD9C',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
      }
    },
  },
  plugins: [],
}
