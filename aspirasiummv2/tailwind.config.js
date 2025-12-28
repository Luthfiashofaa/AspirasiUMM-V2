 /** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#0c1c4a',
        'primary-pink': '#c0003b',
        'primary-surface': '#0b1221',
        'primary-stroke': '#1f2a44',
        'cream-bg': '#fdf4e3',
        'brand-blue': '#0c1c4a',
        'brand-red': '#c0003b',
        'brand-cream': '#fdf4e3',
      },
    },
  },
  plugins: [],
}