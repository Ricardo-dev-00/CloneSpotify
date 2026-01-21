/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spotify: {
          black: '#121212',
          gray: '#181818',
          'gray-hover': '#282828',
          green: '#1ED760',
          white: '#FFFFFF',
          'text-gray': '#B3B3B3',
          border: '#2A2A2A',
        },
      },
    },
  },
  plugins: [],
}
