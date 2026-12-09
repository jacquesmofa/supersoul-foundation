import type { Config } from 'tailwindcss';

// SuperSoul Foundation design tokens: "Golden Hour". See brand-dna.md.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm espresso charcoal: lighter and warmer than the demo's #080808, so the gold can glow without the page feeling heavy.
        night: { DEFAULT: '#342B28', 2: '#3F3531', 3: '#4D413C', line: '#64554D' },
        // Glowing gold: the brand. bright = light glow, deep = gold that is readable on ivory (AA).
        gold: { DEFAULT: '#E4B43F', bright: '#F7D77E', glow: '#FFE7A3', deep: '#8A6213' },
        // Ivory and sand: the daylight sections
        ivory: { DEFAULT: '#FBF6EC', 2: '#F4EADA', line: '#E6D8C0' },
        // Soul rose: warmth for sisterhood and care, used sparingly
        rose: { DEFAULT: '#C4685A', deep: '#9E4C40', pale: '#F5DCD3' }, // DEFAULT = decoration only; deep = text
        cream: '#F6EEDF', // text on night
        mist: '#CDBFAD', // quiet text on night
        cocoa: '#5E4F48', // body text on ivory
      },
      fontFamily: {
        display: ['Prata', 'Georgia', 'serif'],
        sans: ['"Outfit Variable"', 'system-ui', 'sans-serif'],
        script: ['Parisienne', 'cursive'],
      },
      maxWidth: { page: '78rem' },
    },
  },
  plugins: [],
} satisfies Config;
