/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: '#1C64F2', // A professional blue for core UI elements
        accent: '#F97316', // An energetic orange for calls to action
        exception: '#EF4444', // A strong red for highlighting critical exceptions
        pending: '#F59E0B', // An amber for in-progress or pending items
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}