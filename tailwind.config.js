/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0C0C0C', dark: '#0E0E10' },
        'amber-warm': '#C79A5B',
        'amber-bright': '#F29A3F',
        plum: { DEFAULT: '#2C1E34', light: '#3D2A4A' },
        cream: '#F7F1E6',
      },
      fontFamily: {
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
