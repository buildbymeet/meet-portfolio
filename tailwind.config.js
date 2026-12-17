/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './jewellery-erp.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // dark red-orange gradient theme (from the reference images). Names kept so every component re-colours at once.
        ink: '#0B0605', // page background
        panel: '#1B0E0A', // cards and stages
        blade: '#FF5A14', // hot orange accent
        gold: '#E39A1B', // amber second accent
        white: '#F6F1EA', // warm white text
        zinc: { 100: '#EDE6DC', 200: '#D6CEC3', 300: '#B9B1A6', 400: '#9A9288', 500: '#7C756C' },
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        body: ['Montserrat', 'system-ui', 'sans-serif'],
        serif: ['"Pinyon Script"', 'cursive'],
        mono: ['Montserrat', 'system-ui', 'sans-serif'],
        jp: ['Montserrat', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
