/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./stages/**/*.html",
    "./**/*.js"
  ],
  safelist: [
    'translate-x-0',
    'translate-x-5',
  ],
  theme: { extend: {} },
  plugins: [],
};
