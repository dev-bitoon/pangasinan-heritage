/** @type {import('tailwindcss').Config} */
// Palette dealt by the taste skill: "green-mat-chocolate" (bone ground,
// forest green accent, chocolate ink). Type: Fraunces / Figtree.
export default {
  content: [
    './app/**/*.{vue,js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        bone: '#e5e1d8',
        paper: '#efece5',
        surface: '#dad5ca',
        ink: '#2a1d17',
        muted: '#54473e',
        line: '#c9c2b5',
        accent: {
          DEFAULT: '#456f3a',
          dark: '#365a2d',
          light: '#a9c79c',
        },
        cocoa: {
          DEFAULT: '#2a1d17',
          2: '#352822',
          ink: '#e5e1d8',
          muted: '#9e968e',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Figtree', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        ui: 'cubic-bezier(.2,.8,.2,1)',
        enter: 'cubic-bezier(.22,1,.36,1)',
      },
    },
  },
  plugins: [require('@tailwindcss/line-clamp')],
}
