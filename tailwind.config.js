/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#102026",
        slateblue: "#1e3a5f",
        harbor: "#0f766e",
        mint: "#d9f3ee",
        sand: "#f6efe4",
        fog: "#f6f8fb",
        line: "#dce5ea",
        warning: "#b7791f",
        danger: "#b42318",
      },
      boxShadow: {
        card: "0 20px 60px rgba(16, 32, 38, 0.08)",
        soft: "0 12px 30px rgba(16, 32, 38, 0.08)",
      },
      fontFamily: {
        sans: ["Aptos", "Segoe UI", "sans-serif"],
        display: ["Georgia", "Cambria", "serif"],
      },
    },
  },
  plugins: [],
};
