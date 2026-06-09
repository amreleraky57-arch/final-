/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        figtree: ['Figtree', 'sans-serif'],
        cairo: ['Cairo', 'sans-serif'],
      },
      colors: {
        brand: {
          pink: '#EC4899',
          purple: '#8B5CF6',
          blue: '#3B82F6',
          dark: '#090B14',
          darker: '#05070D',
          card: '#0D1020',
          border: '#1A1F35',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #EC4899, #8B5CF6, #3B82F6)',
        'brand-gradient-h': 'linear-gradient(90deg, #EC4899, #8B5CF6, #3B82F6)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}
