import type { Config } from 'tailwindcss'
export default {
  content: ['./app/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        indigo: { 800: '#2C3E6B', 900: '#1E2D50' },
        amber: { 400: '#D4A843', 500: '#C49A38' },
      },
      fontFamily: {
        heading: ['Cinzel', 'serif'],
        body: ['Lato', 'sans-serif'],
      },
    },
  },
} satisfies Config
