/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./layouts/**/*.html', './content/**/*.md'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        // The page: the icons' off-white, and their near-black for text.
        paper: { DEFAULT: '#f5f5ef', card: '#ffffff', sunk: '#ebebe3' },
        line: { DEFAULT: '#deded4', strong: '#bdbdb1' },
        ink: { DEFAULT: '#161514', dim: '#54534d', faint: '#85847b' },
        // Terminals and code stay dark, as the apps are.
        night: { DEFAULT: '#161514', text: '#d6d6cc', faint: '#7d7c74' },
        // The icons' own accents (branding/*.svg): fills and marks.
        player: '#c9ff45',
        graphics: '#f179d1',
        lighting: '#ffd45a',
        display: '#62d6ff',
        // Whichever app a page or a block is about, set with
        // style="--accent: ...; --accent-ink: ...": the accent itself for
        // fills, and a darker one that reads as text on the page.
        accent: { DEFAULT: 'var(--accent)', ink: 'var(--accent-ink)' },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
