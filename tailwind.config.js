/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        heading: ['"Outfit"', '"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif']
      },
      colors: {
        jamco: {
          gold: '#DEB759',
          goldHover: '#C99E3B',
          goldLight: '#F5E7C8',
          goldMuted: '#B0934E',
          bronze: '#63482A',
          bronzeHover: '#4E361E',
          bronzeOverlay: 'rgba(99, 72, 42, 0.88)',
          dark: '#0C0906',
          cream: '#FAF8F5',
          creamCard: '#FFFFFF'
        }
      },
      boxShadow: {
        jamco: '0 8px 25px -4px rgba(99, 72, 42, 0.08), 0 0 0 1px rgba(222, 183, 89, 0.2)',
        'jamco-lg': '0 20px 40px -10px rgba(99, 72, 42, 0.16), 0 0 0 1px rgba(222, 183, 89, 0.35)',
        'gold-btn': '0 6px 20px -2px rgba(222, 183, 89, 0.4)'
      }
    }
  },
  plugins: []
};
