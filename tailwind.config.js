/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        salon: {
          bg: '#FBF0ED',
          'bg-alt': '#F5E5E1',
          'bg-soft': '#FAF4F2',
          burgundy: '#5A1C22',
          'burgundy-dark': '#401317',
          'burgundy-light': '#7A2A32',
          pill: '#E5B8BC',
          'pill-hover': '#DAA4AA',
          rose: '#D89BA2',
          card: '#FFFFFF',
          text: '#5A1C22',
          muted: '#8A585E',
          border: '#E8D2CC'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Outfit', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 35s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
