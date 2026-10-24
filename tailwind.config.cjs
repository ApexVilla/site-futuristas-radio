module.exports = {
  content: ['./index.html', './*.tsx', './components/**/*.tsx', './pages/**/*.tsx'],
  theme: {
    extend: {
      colors: {
        vinotinto: {
          DEFAULT: '#7f0d0d',
          light: '#a13b3b',
          dark: '#4a0505',
          900: '#2b0202',
        },
        red: { brand: '#E63946' },
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
};
