/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    'shadow-soft',
    'shadow-glow'
  ],
  theme: {
    extend: {
      colors: {
        mint: '#A8E6CF',
        sage: '#DCEDC1', 
        peach: '#FFD3B6',
        coral: '#FFAAA5',
        // Variations for depth
        'mint-light': '#C4F0DB',
        'mint-dark': '#8FD9B8',
        'sage-light': '#E8F3CE',
        'sage-dark': '#D0E4B4',
        'peach-light': '#FFE0C9',
        'peach-dark': '#FFC6A3',
        'coral-light': '#FFBBB8',
        'coral-dark': '#FF9992',
        // Neutral colors
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },
      fontFamily: {
        'logo': ['Fredoka', 'cursive'],
        'body': ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 30px rgba(0, 0, 0, 0.15)',
        'soft': '0 2px 15px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 20px rgba(168, 230, 207, 0.3)',
        'coral-glow': '0 0 20px rgba(255, 170, 165, 0.3)',
        'peach-glow': '0 0 20px rgba(255, 211, 182, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-in': 'slideIn 0.5s ease-out',
        'bounce-soft': 'bounceSoft 0.8s ease-in-out',
        'float': 'float 4s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-30px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};