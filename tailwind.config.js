/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './jewellery-erp.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050908',
        panel: '#0a1210',
        blade: '#3cf2b5', // mint: primary accent
        gold: '#ffc861', // warm secondary (nod to the jewellery ERP)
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
