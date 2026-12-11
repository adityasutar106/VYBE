/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#1B1B1D',
          deep: '#161618',
          surface: '#242226',
          elevated: '#29252E',
        },
        surface: {
          DEFAULT: '#242226',
          elevated: '#29252E',
        },
        burgundy: {
          DEFAULT: '#500B20',
          dark: '#3D0818',
          light: '#68112B',
        },
        crimson: {
          DEFAULT: '#A50032',
          hover: '#C00C42',
          bright: '#E03E6B',
        },
        plum: {
          DEFAULT: '#382F49',
          card: '#29252E',
          soft: '#322B3F',
        },
        edge: {
          DEFAULT: '#39343B',
        },
        ink: {
          DEFAULT: '#FFFFFF',
          secondary: '#C9C5CA',
          muted: '#9C96A0',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
