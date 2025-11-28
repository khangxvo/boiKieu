/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'viet-red': '#DA251D',
        'viet-gold': '#FFD700',
        'silk': '#F5E6D3',
        'bamboo': '#8B7355',
      },
      fontFamily: {
        'serif': ['Crimson Text', 'serif'],
      },
    },
  },
  plugins: [],
}
