/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0B',
        charcoal: '#111113',
        elevated: '#17171A',
        ivory: '#F5F0E8',
        stone: '#A19D94',
        brass: '#C8A97E',
        'brass-light': '#DCC39F',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
