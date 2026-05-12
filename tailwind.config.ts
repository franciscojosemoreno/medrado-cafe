import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  '#f0faf4',
          100: '#dcf2e7',
          200: '#b3e3cc',
          300: '#7dcbaa',
          400: '#44aa82',
          500: '#238f67',
          600: '#147352',
          700: '#0e5c41',
          800: '#0A4A35',
          900: '#073320',
          950: '#041e13',
        },
        cream: {
          100: '#FDFBF6',
          200: '#FAF5EA',
          300: '#F5EDD8',
          400: '#EBE0C8',
          500: '#D6C9AE',
        },
        sun: {
          300: '#FFD54F',
          400: '#F4B400',
          500: '#DFA000',
        },
      },
      fontFamily: {
        sans:    ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        serif:   ['var(--font-playfair)', 'Georgia', 'serif'],
        display: ['var(--font-unbounded)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
