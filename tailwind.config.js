/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f8ff',
          100: '#e0f1ff',
          200: '#b3d9ff',
          300: '#80bfff',
          400: '#4d99ff',
          500: '#2E75B6',
          600: '#2660a0',
          700: '#1a4a88',
          800: '#0d3570',
          900: '#061e58',
        },
        success: {
          50: '#f0f9ff',
          100: '#e8f5e9',
          500: '#27AE60',
          600: '#229954',
          700: '#1d7e4f',
        },
        neutral: {
          50: '#f9f9f9',
          100: '#f5f5f5',
          200: '#ebebeb',
          300: '#d9d9d9',
          400: '#999999',
          500: '#666666',
          600: '#333333',
          700: '#222222',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
      },
      borderColor: {
        DEFAULT: '#ebebeb',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
        base: '0 1px 3px rgba(0, 0, 0, 0.1)',
        md: '0 4px 6px rgba(0, 0, 0, 0.1)',
        lg: '0 8px 24px rgba(46, 117, 182, 0.15)',
        'primary': '0 2px 8px rgba(46, 117, 182, 0.1)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
