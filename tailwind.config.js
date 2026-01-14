/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy-afore': '#001A3D', // Azul financiero serio
        'gold-afore': '#B89355', // Dorado para pensiones
      },
    },
  },
  plugins: [],
}