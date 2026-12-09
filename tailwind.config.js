/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sky: {
          50: '#EAF8FF',
          100: '#D6F1FF',
          200: '#B3E5FB',
          300: '#87CEEB',
          400: '#5BB8DC',
          500: '#3AA3CC',
          600: '#2B87AD',
          700: '#236D8C',
        },
        navy: {
          DEFAULT: '#123047',
          soft: '#3D5A70',
          muted: '#5A7488',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px rgba(135, 206, 235, 0.25)',
        cardHover: '0 16px 45px rgba(60, 160, 210, 0.35)',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'fade-up': 'fade-up 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};
