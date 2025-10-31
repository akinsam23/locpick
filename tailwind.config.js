/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './public/index.html',
    './src/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './App.tsx'
  ],
  theme: {
    extend: {}
  },
  plugins: []
};


