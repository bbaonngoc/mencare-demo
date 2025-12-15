/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#e8f0ff',
          100: '#d3e1ff',
          200: '#a7c3ff',
          300: '#7aa5ff',
          400: '#4e87ff',
          500: '#326ce6',
          600: '#264fba',
          700: '#1a3488',
          800: '#0f1f5c',
          900: '#080f33',
        },
      },
    },
  },
  plugins: [],
}

