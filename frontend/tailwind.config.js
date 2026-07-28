/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          indigo: '#29145c',
          purple: '#35309c',
          violet: '#3623dd',
          blue: '#007BFF',
          green: '#20c520',
          greenDark: '#4e793e',
        },
        state: {
          success: '#20c520',
          warning: '#F59E0B',
          error: '#dc3545',
        },
      },
      fontFamily: {
        display: ['"Manrope"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(90deg, #29145c, #20c520)',
        'card-glass': 'linear-gradient(160deg, rgba(255,255,255,0.9), rgba(255,255,255,0.7))',
      },
      boxShadow: {
        glow: '0 8px 24px -6px rgba(41,20,92,0.35)',
        'glow-cyan': '0 8px 24px -6px rgba(0,123,255,0.35)',
        card: '0 4px 16px rgba(0,0,0,0.08)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-delay': 'float 7s ease-in-out 1.5s infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
