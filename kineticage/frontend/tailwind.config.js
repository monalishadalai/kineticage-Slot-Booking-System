/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f3',
          100: '#e5ede2',
          200: '#cddcc7',
          300: '#a9c39d',
          400: '#80a56f',
          500: '#5f8a4d',
          600: '#496e3b',
          700: '#3b5731',
          800: '#31462a',
          900: '#293b24',
        },
        clay: {
          50: '#fbf5f0',
          100: '#f5e5d8',
          200: '#eac8ae',
          300: '#dda37c',
          400: '#cf7c4f',
          500: '#c05f32',
          600: '#a44a27',
          700: '#833a22',
          800: '#6b3121',
          900: '#5a2b1e',
        },
        // Brass — the signature accent. Used sparingly: the hero rhythm line,
        // the pull-quote mark, and CTA highlights. Never a background fill.
        brass: {
          50: '#faf4e7',
          100: '#f1e2bf',
          200: '#e3c688',
          300: '#d3a95a',
          400: '#c2933f',
          500: '#a97a2f',
          600: '#8a6226',
          700: '#6c4c1f',
        },
        cream: '#efe9da',
      },
      fontFamily: {
        display: ['"Domine"', 'Georgia', 'serif'],
        body: ['"Work Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
