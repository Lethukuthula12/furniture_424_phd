/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2d6a4f',
        secondary: '#40916c',
        accent: '#f4a261',
      }
    },
  },
  plugins: [],
}
