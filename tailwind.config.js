/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#fdfcf8',
          100: '#faf7f0',
          200: '#f5ede0',
          300: '#ede0c8',
          400: '#e2cfa8',
          500: '#d4b887',
          600: '#c4a373',
          700: '#a68a5f',
          800: '#8a7250',
          900: '#715e44',
        },
        ocean: {
          50: '#f0fdfa',
          25: '#f7fffe',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        coral: {
          50: '#fef7f0',
          100: '#fdeee0',
          200: '#fad9c0',
          300: '#f6be95',
          400: '#f19968',
          500: '#ed7544',
          600: '#de5a2a',
          700: '#b84620',
          800: '#933a20',
          900: '#76321e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
