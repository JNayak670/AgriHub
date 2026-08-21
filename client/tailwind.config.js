/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        agriGreen: '#22c55e', 
        agriLight: '#f0fdf4', 
        agriDark: '#14532d',  
      }
    },
  },
  plugins: [],
}