/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#08090d',
          subtle: '#0d0f15',
          elevated: '#12151f',
          surface: '#171b26',
          card: '#1b2130',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-hover': 'rgba(0, 240, 168, 0.35)',
        },
        accent: {
          DEFAULT: '#00f0a8',
          hover: '#05d69e',
          glow: 'rgba(0, 240, 168, 0.25)',
          dim: '#008f64',
          cyan: '#00d2ff',
          emerald: '#10b981',
        },
        text: {
          primary: '#f3f4f6',
          secondary: '#9ca3af',
          muted: '#6b7280',
          dark: '#4b5563',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'accent-glow': '0 0 25px -5px rgba(0, 240, 168, 0.3)',
        'cyan-glow': '0 0 25px -5px rgba(0, 210, 255, 0.3)',
        'card-subtle': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
        'card-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 20px -2px rgba(0, 240, 168, 0.15)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
