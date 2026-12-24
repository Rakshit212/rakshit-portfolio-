/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        kanit: ['Kanit', 'sans-serif'],
      },
      colors: {
        canvas: '#090909',
        surface: '#111115',
        primary: '#F5F5F5',
        secondary: '#A0A0A0',
        electricPurple: '#8B5CF6',
        subtleBlue: '#38BDF8',
      },
    },
  },
  plugins: [],
};
