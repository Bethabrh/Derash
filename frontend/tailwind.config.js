/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        derash: {
          bg: '#F4F7FB',
          surface: '#FFFFFF',
          border: '#D7E0EA',
          navy: '#0B2545',
          'navy-deep': '#07182E',
          'navy-soft': '#E7EEF6',
          ink: '#122033',
          muted: '#526070',
          emergency: '#B42318',
          'emergency-hover': '#912018',
          'emergency-soft': '#FEF3F2',
          'emergency-border': '#FECDCA',
          amber: '#B54708',
          'amber-soft': '#FFFAEB',
          'amber-border': '#FEDF89',
          teal: '#0F6E6B',
          'teal-soft': '#E7F5F4',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans Ethiopic"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11, 37, 69, 0.05), 0 10px 28px -16px rgba(11, 37, 69, 0.18)',
        'card-hover': '0 16px 36px -18px rgba(11, 37, 69, 0.32)',
      },
    },
  },
  plugins: [],
};
