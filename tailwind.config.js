/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      colors: {
        fesc: {
          red: '#c41e3a',
          black: '#222222',
          white: '#ffffff',
          'gray-light': '#f4f4f4',
          'gray-medium': '#e0e0e0',
          'gray-dark': '#6c757d',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
