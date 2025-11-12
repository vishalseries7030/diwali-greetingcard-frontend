/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        diwali: {
          orange: '#ff6b35',
          deepOrange: '#d84315',
          gold: '#ffd700',
          darkGold: '#c7a500',
          cream: '#fff8e1',
          darkBlue: '#1a1a2e',
          mediumBlue: '#16213e',
          lightBlue: '#0f3460',
        }
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'sparkle': 'sparkle 3s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { 
            opacity: '0.7',
            filter: 'drop-shadow(0 0 5px #ffd700)'
          },
          '100%': { 
            opacity: '1',
            filter: 'drop-shadow(0 0 15px #ffd700)'
          }
        },
        sparkle: {
          '0%, 100%': { 
            opacity: '0.3',
            transform: 'scale(0.8)'
          },
          '50%': { 
            opacity: '1',
            transform: 'scale(1.2)'
          }
        },
        float: {
          '0%, 100%': {
            transform: 'translateY(0px)'
          },
          '50%': {
            transform: 'translateY(-10px)'
          }
        }
      },
      backgroundImage: {
        'diwali-gradient': 'linear-gradient(135deg, #ff6b35 0%, #f7931e 25%, #ffd700 50%, #ff8c00 75%, #ff4500 100%)',
        'dark-gradient': 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        'light-gradient': 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      }
    },
  },
  plugins: [],
}