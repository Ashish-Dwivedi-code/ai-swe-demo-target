/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          bg: '#FBF9F5',
          cream: '#F4EFEA',
          beige: '#E6DFD5',
          sand: '#D4CBBF',
          charcoal: '#222222',
          dark: '#1A1A1A',
          muted: '#777777',
          accent: '#C5B4E3',
          gold: '#C5A880',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
