/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        derash: {
          bg: '#FAF9F6',
          surface: '#FFFFFF',
          border: '#E5E3DC',
          green: '#0F5132',
          'green-dark': '#0A3B24',
          'green-soft': '#E8F3ED',
          'green-muted': '#198754',
          charcoal: '#1F2937',
          ink: '#111827',
          muted: '#4B5563',
          emergency: '#B91C1C',
          'emergency-soft': '#FEF2F2',
          'emergency-border': '#FECACA',
          amber: '#B45309',
          'amber-soft': '#FFFBEB',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans Ethiopic"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px -2px rgba(17, 24, 39, 0.06), 0 1px 4px -1px rgba(17, 24, 39, 0.04)',
        'card-hover': '0 10px 24px -6px rgba(15, 81, 50, 0.12), 0 4px 8px -2px rgba(17, 24, 39, 0.06)',
      },
    },
  },
  plugins: [],
};
