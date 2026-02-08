/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: '#ff8f1f',
        royal: '#1b48ff',
        pearl: '#f5f6fb',
      },
      fontFamily: {
        serifDisplay: ['"Playfair Display"', 'serif'],
        space: ['"Space Grotesk"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px rgba(27, 72, 255, 0.35)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
