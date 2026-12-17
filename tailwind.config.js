/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './jewellery-erp.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // light "paper and ink" theme. Names are kept from the old dark theme so every component re-colours at once.
        ink: '#F4EFE6', // page background (paper)
        panel: '#EAE3D5', // slightly darker paper
        blade: '#B5482A', // brick red accent
        gold: '#5F6F3F', // muted olive for small labels
        white: '#1C1A17', // every text-white / border-white / bg-white tint becomes ink
        zinc: { 100: '#2A2722', 200: '#3A362F', 300: '#4A453D', 400: '#645E53', 500: '#7A7468' },
      },
      fontFamily: {
        display: ['Lora', 'Georgia', 'serif'],
        body: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        mono: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        jp: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
