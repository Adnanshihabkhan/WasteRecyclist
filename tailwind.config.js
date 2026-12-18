/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: {
            50: '#f0fdf4',
            100: '#dcfce7',
            200: '#bbf7d0',
            300: '#86efac',
            400: '#4ade80',
            500: '#22c55e',
            600: '#16a34a',
            700: '#15803d',
            800: '#166534',
            900: '#14532d',
            950: '#052e16',
          },
          yellow: {
            50: '#fefce8',
            100: '#fef9c3',
            200: '#fef08a',
            300: '#fde047',
            400: '#facc15',
            500: '#eab308',
            600: '#ca8a04',
            700: '#a16207',
            800: '#854d0e',
            900: '#713f12',
          },
        },
        paper: {
          DEFAULT: '#f4f9f5',
          light: '#ffffff',
          dark: '#e5f2e8',
        },
        charcoal: {
          DEFAULT: '#0c1f14',
          muted: '#33483c',
          soft: '#566b5f',
        },
        forest: {
          DEFAULT: '#16a34a',
          light: '#22c55e',
          dark: '#052e16',
          tint: '#dcfce7',
        },
        terracotta: {
          DEFAULT: '#ca8a04',
          dark: '#a16207',
          tint: '#facc15',
        },
        rule: '#cfe3d5',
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
