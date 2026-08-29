/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vigil: {
          bg: '#080c14',
          surface: '#0d1527',
          surfaceHover: '#131e36',
          border: '#1e293b',
          borderLight: '#334155',
          accent: '#06b6d4',      // Cyber cyan
          accentGlow: 'rgba(6, 182, 212, 0.15)',
          emerald: '#10b981',     // Low risk / Allow
          emeraldGlow: 'rgba(16, 185, 129, 0.2)',
          amber: '#f59e0b',       // Medium risk / Verify
          amberGlow: 'rgba(245, 158, 11, 0.2)',
          rose: '#f43f5e',        // High risk / Block
          roseGlow: 'rgba(244, 63, 94, 0.25)',
          dark: '#05070c',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.03)' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        }
      }
    },
  },
  plugins: [],
}
