/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        app: '#000000',
        sidebar: '#000000',
        editor: '#000000',
        terminal: '#000000',
        tab: '#000000',
        border: '#26272f',
        ink: '#d7dae0',
        dim: '#767b8a',
        faint: '#454854',
        gold: '#d8a657',
        sage: '#8fb996',
        skyblue: '#7aa2c7',
        rust: '#e0645a',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'Consolas', '"Courier New"', 'monospace'],
      },
    },
  },
  plugins: [],
}
