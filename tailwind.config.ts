import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', '"Noto Sans"', 'sans-serif'],
        serif: ['"Source Serif 4 Variable"', 'Georgia', '"Noto Serif KR"', 'serif'],
      },
      colors: {
        soo: { 50: '#fff1f0', 100: '#ffe0dc', 200: '#ffc1b8', 400: '#ff6b57', 500: '#f0412b', 600: '#d42f1b', 700: '#a82414' },
        ink: { 900: '#14110f', 800: '#1f1a17', 700: '#2e2823' },
        cream: '#fff8ef',
      },
      keyframes: {
        floaty: { '0%,100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-18px) rotate(6deg)' } },
        slideUp: { from: { transform: 'translateY(100%)' }, to: { transform: 'translateY(0)' } },
        slideLeft: { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        pop: { '0%': { transform: 'scale(.6)', opacity: '0' }, '60%': { transform: 'scale(1.15)' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        toastIn: { from: { transform: 'translate(-50%, 20px)', opacity: '0' }, to: { transform: 'translate(-50%, 0)', opacity: '1' } },
      },
      animation: {
        floaty: 'floaty 5s ease-in-out infinite',
        slideUp: 'slideUp .3s cubic-bezier(.2,.8,.2,1)',
        slideLeft: 'slideLeft .3s cubic-bezier(.2,.8,.2,1)',
        fadeIn: 'fadeIn .2s ease-out',
        pop: 'pop .35s ease-out',
        toastIn: 'toastIn .25s ease-out',
      },
    },
  },
  plugins: [],
};
export default config;
