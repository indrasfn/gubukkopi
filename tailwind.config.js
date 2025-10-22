/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.{html,js}'],
  theme: {
    extend: {
      fontFamily: {
        raleway: ['Raleway'],
      },
      colors: {
        'coklat': '#DA7E37',
        'hitam': '#040404',
        'abu': '#212529',
        'cream': '#FFD1AD',
        'putih': '#FFFFFF',
        'shadow-color': '#272727',
        'menu': '#653A2A',
      },
    },
  },
  plugins: [],
}

