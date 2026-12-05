/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        ink: '#1E1237',
        brand: '#5B2A9E',
        'brand-dark': '#43207A',
        tint: '#F5F0FC',
        line: '#E3DAF3',
      },
    },
  },
  plugins: [],
};
