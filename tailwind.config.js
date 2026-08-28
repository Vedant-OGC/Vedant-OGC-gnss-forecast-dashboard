/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#05080f',
        panel: '#0a1220',
        'panel-2': '#0c1728',
        line: '#152741',
        muted: '#7d90ad',
        accent: '#22d3ee',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        panel: '0 0 0 1px rgba(21,39,65,0.9), 0 10px 30px -20px rgba(0,0,0,0.9)',
      },
    },
  },
  plugins: [],
}
