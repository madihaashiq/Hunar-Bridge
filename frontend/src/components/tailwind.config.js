/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#102B46',
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          700: '#1D4268',
          800: '#143554',
          900: '#102B46',
          950: '#0A1C2E',
        },
        teal: {
          DEFAULT: '#18A99B',
          50: '#E8F7F6',
          100: '#C5ECE8',
          200: '#8EDAD2',
          500: '#18A99B',
          600: '#148F83',
          700: '#107369',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(16, 43, 70, 0.06)',
        elevated: '0 12px 32px -4px rgba(16, 43, 70, 0.12)',
      },
    },
  },
  plugins: [],
};
