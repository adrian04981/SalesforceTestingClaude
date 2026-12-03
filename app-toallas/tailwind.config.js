/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0066CC',
        success: '#00AA44',
        warning: '#FF9900',
        danger: '#CC0000',
      }
    },
  },
  plugins: [],
}
