/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#F8DDE3',
        cream: '#FFF9F5',
        rose: '#D99AA8',
        mauve: '#B77C91',
        warm: '#70545B',
        white: '#FFFFFF',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', '"DM Sans"', 'sans-serif'],
        decorative: ['"Cormorant Garamond"', 'cursive'],
      },
    },
  },
  plugins: [],
};
