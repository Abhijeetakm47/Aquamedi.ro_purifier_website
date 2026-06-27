/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0A1628',
        cyan: {
          DEFAULT: '#00D4FF',
          dark: '#00A8CC',
        },
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 20px rgba(0, 212, 255, 0.5), 0 0 40px rgba(0, 212, 255, 0.2)',
        'neon-sm': '0 0 10px rgba(0, 212, 255, 0.4)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.37)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseRing: 'pulseRing 2s ease-out infinite',
        slideHero: 'slideHero 20s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotateY(0deg)' },
          '50%': { transform: 'translateY(-20px) rotateY(10deg)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.8)', opacity: '1' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
        slideHero: {
          '0%, 33%': { opacity: '1' },
          '34%, 66%': { opacity: '0' },
          '67%, 100%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
