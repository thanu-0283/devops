module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        'brand-purple': {
          DEFAULT: '#6B21A8',
          50: '#F7EEFF',
          100: '#EFDBFF',
          200: '#DFB7FF',
          300: '#CF93FF',
          400: '#BF6FFF',
          500: '#AF4BFF',
          600: '#8B32D9',
          700: '#6B21A8',
          800: '#4A156F',
          900: '#2A0A3A',
        }
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0,0,0,0.1)'
      },
      backdropBlur: {
        xs: '2px'
      }
    },
  },
  plugins: [],
}
