/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Space Grotesk', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace']
      },
      colors: {
        aws: {
          50: '#fff8eb',
          100: '#ffefc9',
          200: '#ffd98f',
          300: '#ffc055',
          400: '#ffad2d',
          500: '#ff9900',
          600: '#e67f00',
          700: '#b86200',
          800: '#8f4c00',
          900: '#663700'
        },
        cloud: {
          50: '#eaf6ff',
          100: '#cfe8ff',
          200: '#a8d5ff',
          300: '#75baff',
          400: '#4a97ff',
          500: '#2674ff',
          600: '#145bd6',
          700: '#0e46a8',
          800: '#0c387f',
          900: '#0a2e66'
        }
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,153,0,0.15), 0 20px 80px rgba(0,0,0,0.45)',
        panel: '0 24px 100px rgba(0,0,0,0.45)'
      },
      backgroundImage: {
        'radial-cloud': 'radial-gradient(circle at top left, rgba(38,116,255,0.2), transparent 32%), radial-gradient(circle at 80% 10%, rgba(255,153,0,0.16), transparent 24%), radial-gradient(circle at 50% 100%, rgba(37,99,235,0.16), transparent 24%)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.55 },
          '50%': { opacity: 1 }
        }
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite'
      }
    }
  },
  plugins: []
};