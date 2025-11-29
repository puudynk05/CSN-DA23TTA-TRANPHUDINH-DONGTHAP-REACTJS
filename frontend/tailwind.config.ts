import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lotus: {
          50: '#fff1f6',
          100: '#ffe4ef',
          200: '#ffbfd9',
          300: '#ff94c2',
          400: '#ff68aa',
          500: '#f9388d',
          600: '#dc136e',
          700: '#b50c58',
          800: '#8d0842',
          900: '#63052d',
        },
        bamboo: {
          50: '#f0fff4',
          100: '#c9f7da',
          200: '#9fe8bd',
          300: '#6fd396',
          400: '#44b979',
          500: '#1c7c54',
          600: '#166043',
          700: '#104530',
        },
        aqua: '#e1fff4',
        night: '#0b1c26',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', '"Inter"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(31, 78, 63, 0.15)',
      },
    },
  },
  plugins: [],
};

export default config;
