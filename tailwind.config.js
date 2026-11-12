/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        app: '#14151a',
        sidebar: '#17181d',
        editor: '#1b1c22',
        terminal: '#0c0d10',
        tab: '#131419',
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
