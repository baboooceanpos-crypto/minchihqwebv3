/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#15162A',
          50: '#F4F5F8',
          100: '#E6E8EF',
          200: '#C9CDDC',
          300: '#9BA1BA',
          400: '#6B7299',
          500: '#4A5079',
          600: '#2E3454',
          700: '#1F2240',
          800: '#15162A',
          900: '#0B0C1A',
        },
        brand: {
          orange: '#FF5C1A',
          yellow: '#FFCB01',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      animation: {
        'flow-dash': 'flow-dash 3s linear infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'float-medium': 'float-medium 5s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'spin-slow': 'spin-slow 40s linear infinite',
        'spin-slower': 'spin-slow 60s linear infinite',
        'flow-comet': 'flow-comet 4.5s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'travel-x': 'travel-x 2.4s cubic-bezier(0.45, 0, 0.55, 1) infinite',
        'travel-y': 'travel-y 2.4s cubic-bezier(0.45, 0, 0.55, 1) infinite',
        'marquee': 'marquee 36s linear infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
        'draw': 'draw 2.5s ease-in-out forwards',
        'orbit': 'orbit 20s linear infinite',
        'orbit-reverse': 'orbit-reverse 25s linear infinite',
        'chat-in': 'chat-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        'flow-dash': {
          '0%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-40' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-medium': {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-8px) translateX(4px)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'flow-comet': {
          '0%': { strokeDashoffset: '440' },
          '70%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-26' },
        },
        'travel-x': {
          '0%': { left: '0%', opacity: '0' },
          '15%': { opacity: '1' },
          '85%': { opacity: '1' },
          '100%': { left: '100%', opacity: '0' },
        },
        'travel-y': {
          '0%': { top: '0%', opacity: '0' },
          '15%': { opacity: '1' },
          '85%': { opacity: '1' },
          '100%': { top: '100%', opacity: '0' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        'draw': {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        'orbit': {
          '0%': { transform: 'rotate(0deg) translateX(var(--orbit-r, 120px)) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(var(--orbit-r, 120px)) rotate(-360deg)' },
        },
        'orbit-reverse': {
          '0%': { transform: 'rotate(360deg) translateX(var(--orbit-r, 120px)) rotate(-360deg)' },
          '100%': { transform: 'rotate(0deg) translateX(var(--orbit-r, 120px)) rotate(0deg)' },
        },
        'chat-in': {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
