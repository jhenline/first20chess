/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        board: {
          light: '#ebecd0',
          dark: '#779556',
        },
      },
    },
  },
  plugins: [],
}
