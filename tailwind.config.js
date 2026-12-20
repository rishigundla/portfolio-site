/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        page: '#f3f5f7',
        panel: '#ffffff',
        line: '#e2e8f0',
        ink: '#0f172a',
        body: '#334155',
        muted: '#64748b',
        accent: '#0f766e',
        chip: { bg: '#ecfdf9', line: '#c7ebe4', ink: '#115e59' },
      },
      fontFamily: {
        sans: ['system-ui', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      borderRadius: { panel: '12px' },
    },
  },
  plugins: [],
}
