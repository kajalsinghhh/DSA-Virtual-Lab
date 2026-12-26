/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      colors: {
        navy: {
          950: '#070913',
          900: '#0B0E1D',
          850: '#0F1327',
          800: '#141933',
          750: '#1A2040',
          700: '#232B52',
        },
        brand: {
          purple: '#7C3AED',
          violet: '#8B5CF6',
          indigo: '#6366F1',
          blue: '#3B82F6',
          cyan: '#06B6D4',
          emerald: '#10B981',
          amber: '#F59E0B',
          rose: '#F43F5E',
        },
      },
      boxShadow: {
        'glow-purple': '0 0 24px rgba(124, 58, 237, 0.35)',
        'glow-blue': '0 0 24px rgba(59, 130, 246, 0.28)',
        'glow-emerald': '0 0 20px rgba(16, 185, 129, 0.32)',
        'card-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.6)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at 80% 35%, rgba(124, 58, 237, 0.28), transparent 55%), radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.16), transparent 45%)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.85' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
