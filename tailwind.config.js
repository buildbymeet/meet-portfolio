/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './jewellery-erp.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1F2A44', // navy
        panel: '#18213A',
        blade: '#C6A75E', // soft gold: primary accent
        gold: '#E8DCC8', // warm beige: secondary / text
        white: '#E8DCC8', // every text-white/border-white becomes warm beige
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        body: ['"Bricolage Grotesque"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        jp: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
