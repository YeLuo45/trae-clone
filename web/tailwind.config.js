/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // TRAE design tokens (extracted from reconnaissance)
        background: {
          DEFAULT: '#0a0b0d',
          dark: '#0a0b0d',
          card: '#121314',
          elevated: '#171a1c',
        },
        surface: {
          1: 'rgba(237, 239, 242, 0.04)',
          2: 'rgba(237, 239, 242, 0.08)',
          3: 'rgba(237, 239, 242, 0.13)',
          4: 'rgba(237, 239, 242, 0.18)',
        },
        text: {
          primary: '#f5f9fe',
          secondary: '#a6aab5',
          tertiary: '#787d87',
        },
        accent: {
          DEFAULT: '#32f08c',   // Bright green
          dark: '#1fa869',
          glow: 'rgba(50, 240, 140, 0.15)',
        },
        border: {
          subtle: 'rgba(237, 239, 242, 0.08)',
          medium: 'rgba(237, 239, 242, 0.18)',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"PingFang SC"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        'container-desktop': '1280px',
      },
      letterSpacing: {
        'tight-display': '-0.04em',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}