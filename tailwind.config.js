/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0e1726',
        body: '#43506a',
        muted: '#7c879c',
        line: '#e3e8ef',
        accent: '#0f766e',
        accentDark: '#0e5a54',
        tint: '#f1f7f6',
        band: '#f6f8fb',
        chip: { bg: '#f1f7f6', line: '#d6ebe7', ink: '#0f766e' },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(14,23,38,.06), 0 8px 24px rgba(14,23,38,.06)',
        cardHover: '0 2px 4px rgba(14,23,38,.06), 0 18px 40px rgba(14,23,38,.1)',
        photo: '0 30px 60px rgba(14,23,38,.12)',
        float: '0 14px 34px rgba(14,23,38,.12)',
        btn: '0 6px 18px rgba(15,118,110,.25)',
      },
      borderRadius: { card: '20px', btn: '12px' },
    },
  },
  plugins: [],
}
