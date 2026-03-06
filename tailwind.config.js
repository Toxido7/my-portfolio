/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f8ff',
          100: '#eaefff',
          200: '#cdd9ff',
          300: '#a6bbff',
          400: '#7f99ff',
          500: '#5a78ff',
          600: '#465fe0',
          700: '#3548b3',
          800: '#253384',
          900: '#18245c',
        },
      },
      boxShadow: {
        soft: '0 6px 24px rgba(0,0,0,0.06)',
      },
      borderRadius: {
        xl2: '1rem',
      },
    },
  },
  plugins: [],
}
