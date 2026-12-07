/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FBFCFA",
        ink: "#172024",
        indigo: {
          deep: "#12191C",
          DEFAULT: "#293538",
        },
        violet: "#397C72",
        lilac: "#EEF2EF",
        warm: "#B89A69",
        signal: "#69CBB4",
        muted: "#697679",
        echelon: {
          black: "#080808",
          panel: "#111110",
          orange: "#F46B27",
          white: "#F5F4F2",
        },
      },
      fontFamily: {
        display: ["Manrope", "Inter", "Arial", "sans-serif"],
        body: ["Inter", "Arial", "sans-serif"],
        mono: ["SFMono-Regular", "Consolas", "Liberation Mono", "monospace"],
      },
      spacing: {
        1: "8px",
        2: "16px",
        3: "24px",
        4: "32px",
        5: "40px",
        6: "48px",
        8: "64px",
        10: "80px",
        12: "96px",
      },
    },
  },
  plugins: [],
};
