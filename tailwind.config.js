/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#000000',
        surface: '#0a0a0b',
        'surface-2': '#121214',
        text: '#f4f1ef',
        muted: '#a8a3a1',
        faint: '#6f6b69',
        pink: '#f2c6d4',
        'pink-soft': 'rgba(242, 198, 212, 0.28)',
        line: 'rgba(255, 255, 255, 0.12)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.34em',
        wider: '0.28em',
        wide: '0.18em',
      }
    },
  },
  plugins: [],
}
