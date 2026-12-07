import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#060b14',
          secondary: '#0d1520',
          card: '#111c2e',
          hover: '#162034',
          border: '#1e2d45',
          input: '#0d1520',
        },
        brand: {
          primary: '#00e676',
          secondary: '#00c853',
          dim: '#00e67620',
          glow: '#00e67640',
        },
        gold: {
          primary: '#ffd700',
          secondary: '#ffb300',
          dim: '#ffd70020',
        },
        status: {
          success: '#00e676',
          error: '#ff4444',
          warning: '#ffb300',
          info: '#2196F3',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #060b14 0%, #0d1a2e 50%, #060b14 100%)',
        'card-gradient': 'linear-gradient(180deg, transparent 0%, rgba(6,11,20,0.9) 100%)',
        'brand-gradient': 'linear-gradient(135deg, #00e676 0%, #00bcd4 100%)',
      },
      boxShadow: {
        'brand': '0 0 20px rgba(0, 230, 118, 0.3)',
        'brand-lg': '0 0 40px rgba(0, 230, 118, 0.4)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
        'gold': '0 0 20px rgba(255, 215, 0, 0.3)',
      },
      animation: {
        'pulse-brand': 'pulse-brand 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
      },
      keyframes: {
        'pulse-brand': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 230, 118, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 230, 118, 0.6)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'slideUp': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fadeIn': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
