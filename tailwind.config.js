/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-black': '#0A0A0A',
        'brand-gray':  '#1A1A1A',
        'brand-input': '#111111',
        'brand-silver':   '#E2E8F0',
        'brand-gold':  '#D4AF37',
        'brand-border':'#2A2A2A',
        'brand-muted': '#444444',
        'wa-green':    '#25D366',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans:  ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, rgba(10,10,10,1) 0%, rgba(10,10,10,0.85) 50%, rgba(10,10,10,0.3) 100%)',
      },
    },
  },
  plugins: [],
}
