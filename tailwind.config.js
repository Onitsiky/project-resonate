/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'Consolas', 'monospace'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: {
          base: '#0a0e14',
          surface: '#0f1520',
          panel: '#141d2b',
          elevated: '#1a2436',
          border: '#1e2d42',
          hover: '#1f2e45',
        },
        accent: {
          red: '#f85149',
          amber: '#d29922',
          green: '#3fb950',
          blue: '#58a6ff',
          cyan: '#79c0ff',
          purple: '#bc8cff',
        },
      },
      keyframes: {
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.15 } },
        beamOut: { '0%': { transform: 'scale(1)', opacity: 0.8 }, '100%': { transform: 'scale(2.2)', opacity: 0 } },
        pulseCard: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(248,81,73,0.4)' },
          '50%': { boxShadow: '0 0 0 6px rgba(248,81,73,0)' },
        },
        slideIn: { from: { transform: 'translateX(24px)', opacity: 0 }, to: { transform: 'translateX(0)', opacity: 1 } },
        fadeIn: { from: { opacity: 0, transform: 'translateY(4px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        scanLine: { '0%': { top: '0%' }, '100%': { top: '100%' } },
      },
      animation: {
        blink: 'blink 1.2s infinite',
        beamOut: 'beamOut 1.8s infinite',
        beamOut2: 'beamOut 1.8s 0.6s infinite',
        beamOut3: 'beamOut 1.8s 1.2s infinite',
        pulseCard: 'pulseCard 1.6s infinite',
        slideIn: 'slideIn 0.25s ease',
        fadeIn: 'fadeIn 0.2s ease',
        scanLine: 'scanLine 3s linear infinite',
      },
    },
  },
  plugins: [],
};
