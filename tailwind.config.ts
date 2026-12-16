import type { Config } from 'tailwindcss';
import containerQueries from '@tailwindcss/container-queries';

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
        // shadcn-style semantic tokens used by /components/ui
        background: '#F5EDE4',
        foreground: '#292522',
        muted: { DEFAULT: '#E5D4C3', foreground: '#7a6a60' },
        primary: { DEFAULT: '#292522', foreground: '#F5EDE4' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'Lato', 'system-ui', 'sans-serif'],
      },
      boxShadow: { soft: '0 20px 60px -20px rgba(41,37,34,0.25)' }
    }
  },
  plugins: [containerQueries]
};
export default config;
