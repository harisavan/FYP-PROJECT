import forms from '@tailwindcss/forms';

/** SPOT design system: "Cybernetic Web3 AI" (dark only) */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace'],
      },
      colors: {
        brand: {
          magenta: '#E81CFF',
          violet: '#7B5CFF',
          cyan: '#18C8FF',
          blue: '#2563EB',
          dark: '#030305',
          surface: '#0A0A0F',
        },
      },
      backgroundImage: {
        'hero-cta': 'linear-gradient(135deg, #2563EB 0%, #7B5CFF 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [forms],
};