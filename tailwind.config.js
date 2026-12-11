/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        serif: [
          'Georgia',
          'Cambria',
          '"Times New Roman"',
          'Times',
          'serif',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#bcd4ff',
          300: '#8eb8ff',
          400: '#5991ff',
          500: '#3366ff',
          600: '#1e48e8',
          700: '#1737c4',
          800: '#182f9d',
          900: '#192b7c',
        },
        paper: {
          light: '#fcfbf8',
          card: '#ffffff',
          dark: '#0f141c',
          darkCard: '#171e29',
        },
      },
      maxWidth: {
        prose: '72ch',
      },
    },
  },
  plugins: [],
};
