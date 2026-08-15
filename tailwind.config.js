/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-black': '#0B0B0B',
        'brand-red': '#FF2D20',
        'brand-dark': '#121212',
        'brand-card': '#161616',
        'brand-border': 'rgba(255, 45, 32, 0.15)',
        'brand-border-hover': 'rgba(255, 45, 32, 0.4)',
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'float-reverse': 'float-reverse 7s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(12px)' },
        },
        'pulse-glow': {
          '0%, 100%': {
            opacity: '0.4',
            filter: 'drop-shadow(0 0 8px rgba(255, 45, 32, 0.3))',
          },
          '50%': {
            opacity: '1',
            filter: 'drop-shadow(0 0 20px rgba(255, 45, 32, 0.7))',
          },
        },
      },
      boxShadow: {
        'red-glow': '0 0 15px rgba(255, 45, 32, 0.15)',
        'red-glow-strong': '0 0 25px rgba(255, 45, 32, 0.45)',
      },
    },
  },
  plugins: [],
}
