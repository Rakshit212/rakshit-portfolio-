/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        kanit: ['Kanit', 'sans-serif'],
      },
      colors: {
        canvas: '#0C0C0C',
        surface: '#121318',
        primary: '#D7E2EA',
        secondary: '#929AA5',
        accentPurple: '#8B5CF6',
        accentBlue: '#38BDF8',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #A78BFA 0%, #6366F1 50%, #38BDF8 100%)',
      },
    },
  },
  plugins: [],
};
