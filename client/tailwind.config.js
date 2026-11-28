/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.12)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        draw: {
          from: { strokeDashoffset: '700' },
          to: { strokeDashoffset: '0' },
        },
        grow: {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        shimmer: {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(100%)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'hero-in': {
          from: { opacity: '0', transform: 'translateY(26px)', filter: 'blur(10px)' },
          to: { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        'hero-reveal': {
          from: { opacity: '0', clipPath: 'inset(18% 0 0 0)', transform: 'translateY(30px) scale(1.05)' },
          to: { opacity: '1', clipPath: 'inset(0 0 0 0)', transform: 'translateY(0) scale(1)' },
        },
        'card-float': {
          '0%, 100%': { transform: 'translateY(0) rotate(-7deg)' },
          '50%': { transform: 'translateY(-11px) rotate(-4deg)' },
        },
        'light-drift': {
          '0%, 100%': { opacity: '0.55', transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { opacity: '0.9', transform: 'translate3d(0, -22px, 0) scale(1.12)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        glow: 'glow 8s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'fade-up': 'fade-up 0.8s ease-out both',
        draw: 'draw 2.6s ease-out forwards',
        grow: 'grow 1.2s ease-out both',
        shimmer: 'shimmer 4s ease-in-out infinite',
        marquee: 'marquee 35s linear infinite',
        'hero-in': 'hero-in 1.1s cubic-bezier(0.22, 1, 0.36, 1) both',
        'hero-reveal': 'hero-reveal 1.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'card-float': 'card-float 6s ease-in-out infinite',
        'light-drift': 'light-drift 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
