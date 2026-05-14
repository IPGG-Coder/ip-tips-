/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'edge-dark':    '#071521',
        'edge-surface': '#0B1B2B',
        'edge-card':    '#0F2236',
        'edge-border':  'rgba(255,255,255,0.07)',
        'edge-green':   '#00C896',
        'edge-lime':    '#B8FF5C',
        'edge-muted':   '#9FB0C0',
        'edge-danger':  '#FF5A6A',
        'edge-warning': '#FFB020',
        'edge-success': '#22C55E',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Satoshi', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-surface': 'linear-gradient(135deg, #0B1B2B 0%, #071521 100%)',
        'gradient-green':   'linear-gradient(135deg, #00C896 0%, #00A87A 100%)',
        'gradient-hero':    'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,200,150,0.08) 0%, transparent 60%)',
      },
      boxShadow: {
        'card':  '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.5)',
        'green': '0 0 20px rgba(0,200,150,0.2)',
        'glow-sm': '0 0 8px rgba(0,200,150,0.15)',
      },
      animation: {
        'fade-up':   'fadeUp 0.5s ease-out forwards',
        'fade-in':   'fadeIn 0.4s ease-out forwards',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'ticker':    'ticker 20s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%':      { opacity: '0.5', transform: 'scale(0.85)' },
        },
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      screens: {
        xs: '375px',
      },
    },
  },
  plugins: [],
}
