/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F6F3EC',
          light: '#FBF9F5',
          dark: '#ECE7DC',
        },
        charcoal: {
          DEFAULT: '#1F211E',
          muted: '#4A4E47',
          soft: '#6A6E66',
        },
        forest: {
          DEFAULT: '#1B4332',
          light: '#2D6A4F',
          dark: '#122E22',
          tint: '#E9EFEA',
        },
        terracotta: {
          DEFAULT: '#B85437',
          dark: '#964129',
          tint: '#F5E7E1',
        },
        rule: '#DDD6C9',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        card: '4px',
      },
    },
  },
  plugins: [],
};
