/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08080a',
        panel: '#101013',
        bone: '#f2eee7',
        ember: '#ff4d1c',
        mute: '#8e8a83',
      },
      fontFamily: {
        display: ['Anton', 'Arial Narrow', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { widest2: '0.18em' },
    },
  },
  plugins: [],
}
