/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: '2rem',
    },
    extend: {
      colors: {
        sage: '#7BA05B',
        sageLight: '#A3BE8C',
        sageDark: '#556B2F',
        beige: '#F5F5DC',
        beigeDark: '#E8E4C9',
        charcoal: '#2F4F4F',
        gold: '#D4AF37',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
