/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2F6F4E',
          50: '#EFF7F3',
          100: '#D5EBDF',
          200: '#ABDBBD',
          300: '#80C99B',
          400: '#56B879',
          500: '#2F6F4E',
          600: '#26593E',
          700: '#1D4430',
          800: '#132E20',
          900: '#0A1910',
        },
        secondary: {
          DEFAULT: '#7FB77E',
          50: '#F2F9F2',
          100: '#DCEEDD',
          200: '#B9DCBA',
          300: '#96CB97',
          400: '#7FB77E',
          500: '#5EA460',
          600: '#4A8B4B',
          700: '#367137',
          800: '#235823',
          900: '#103E10',
        },
        accent: '#F2C94C',
        cream: '#FFFDF7',
        'cream-100': '#FFF9E7',
        'cream-200': '#FFF3C9',
        muted: '#6B7280',
      },
      fontFamily: {
        heading: ['Poppins', 'Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 20px rgba(0,0,0,0.06)',
        'card': '0 4px 30px rgba(0,0,0,0.08)',
        'hover': '0 12px 40px rgba(47, 111, 78, 0.18)',
        'green': '0 8px 30px rgba(47, 111, 78, 0.25)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #2F6F4E 0%, #1a4a33 60%, #0d2e1f 100%)',
        'accent-gradient': 'linear-gradient(135deg, #F2C94C 0%, #F2994A 100%)',
        'green-gradient': 'linear-gradient(135deg, #2F6F4E 0%, #7FB77E 100%)',
      },
    },
  },
  plugins: [],
}
