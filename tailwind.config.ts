import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F5EDE4',
        beige: '#E5D4C3',
        blush: '#D9B8A7',
        mocha: '#8A6654',
        charcoal: '#292522',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'Lato', 'system-ui', 'sans-serif'],
      },
      boxShadow: { soft: '0 20px 60px -20px rgba(41,37,34,0.25)' }
    }
  },
  plugins: []
};
export default config;
