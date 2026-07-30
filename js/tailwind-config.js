tailwind.config = {
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff7fa",
          100: "#ffe8f0",
          200: "#ffd0e0",
          300: "#f7b0c8",
          400: "#e889ab",
          500: "#d46b92",
        },
        ink: "#111111",
        soft: "#fafafa",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        sans: ["Outfit", "sans-serif"],
      },
      boxShadow: {
        soft: "0 26px 58px rgba(17,17,17,0.14), 0 10px 22px rgba(17,17,17,0.08)",
        blush: "0 24px 50px rgba(232,137,171,0.3)",
      },
    },
  },
};
