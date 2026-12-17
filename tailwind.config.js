const color = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // The values are in src/index.css, one set for each theme.
      colors: {
        app: color('app'),
        sidebar: color('bar'),
        editor: color('app'),
        terminal: color('bar'),
        tab: color('bar'),
        'tab-active': color('tab-active'),
        raised: color('raised'),
        card: color('card'),
        border: color('border'),
        ink: color('ink'),
        dim: color('dim'),
        faint: color('faint'),
        gold: color('gold'),
        'gold-light': color('gold-light'),
        sage: color('sage'),
        skyblue: color('skyblue'),
        rust: color('rust'),
      },
      // Orange text needs its own value: the accent is too light to be read on white.
      textColor: {
        gold: color('gold-text'),
      },
      fontFamily: {
        mono: ['"Fira Code"', 'Consolas', '"Courier New"', 'monospace'],
      },
    },
  },
  plugins: [],
}
