/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './vite.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#142B46',
          dark: '#0D1E33',
          light: '#1E3F66'
        },
        construction: {
          DEFAULT: '#F59E0B',
          hover: '#D97706',
          light: '#FEF3C7'
        }
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(20, 43, 70, 0.12)',
        elevated: '0 20px 45px -15px rgba(20, 43, 70, 0.18)'
      }
    }
  },
  plugins: []
};
