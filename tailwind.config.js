/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF8F5",
        champagne: "#C9A962",
        "champagne-light": "#E8D5A8",
        ink: "#1A1A1A",
        stone: "#6B6B6B",
        mist: "#E8E6E3",
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          "Cormorant Garamond",
          "Georgia",
          "Times New Roman",
          "serif",
        ],
      },
      letterSpacing: {
        widest: "0.2em",
      },
      boxShadow: {
        soft: "0 8px 40px -12px rgba(26, 26, 26, 0.08)",
        "soft-hover": "0 20px 50px -16px rgba(201, 169, 98, 0.15)",
      },
    },
  },
  plugins: [],
};
