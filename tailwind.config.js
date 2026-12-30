
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-red': '#E10613',
        'brand-red-hover': '#B80510',

        'brand-black': '#080808',
        'brand-gray': '#1B1B1D',
        'brand-input': '#141416',

        'brand-silver': '#C8CDD2',
        'brand-white': '#F4F4F4',
        'brand-steel': '#737A82',

        'brand-border': '#34383D',
        'brand-muted': '#92979D',

        'wa-green': '#25D366',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(to right, rgba(8,8,8,0.98) 0%, rgba(8,8,8,0.78) 48%, rgba(8,8,8,0.12) 100%)',
        'brand-gradient':
          'linear-gradient(135deg, #E10613 0%, #B80510 100%)',
        'chrome-gradient':
          'linear-gradient(135deg, #737A82 0%, #F4F4F4 45%, #92979D 100%)',
      },
      boxShadow: {
        'brand-red': '0 0 24px rgba(225, 6, 19, 0.18)',
      },
    },
  },
  plugins: [],
}
