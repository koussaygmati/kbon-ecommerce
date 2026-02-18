// tailwind.config.cjs
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#f5f5f5",
        foreground: "#111111",
        border: "#e5e7eb",
      },
    },
  },
  plugins: [],
};
