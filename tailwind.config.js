/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'afas-green': '#1c341d',
        'afas-orange': '#ef7e17',
        'afas-orange-light': '#f8ad1e',
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        afas: {
          primary: "#1c341d",
          secondary: "#ef7e17",
          accent: "#f8ad1e",
          neutral: "#1c341d",
          "base-100": "#ffffff",
          info: "#3abff8",
          success: "#36d399",
          warning: "#fbbd23",
          error: "#f87272",
        },
      },
    ],
  },
}
