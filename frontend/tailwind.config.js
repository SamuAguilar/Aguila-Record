// frontend/tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
 
  content: [
    "./index.html",
    
    // ESTA LÍNEA ES LA CLAVE: Asegúrate de que termina con scss
    "./src/**/*.{js,ts,jsx,tsx,scss}", 
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}