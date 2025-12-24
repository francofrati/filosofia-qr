/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        background: "#0f172a", // slate-900
        primary: "#1e293b", // slate-800
        accent: "#c084fc", // purple-400
      },
    },
  },

  plugins: [],
};
