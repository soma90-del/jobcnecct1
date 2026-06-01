/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif']
      },
      colors: {
        navy: {
          DEFAULT: '#0A1628',
          2: '#0D1F3C',
          3: '#132547'
        }
      }
    }
  },
  plugins: []
};
