module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { cream: "#efe6d6", stone: "#9c978f", camel: "#b58b5e" },
      fontFamily: {
        display: ['"Playfair Display"', "Didot", '"Bodoni MT"', "serif"],
        sans: ["Jost", "system-ui", "sans-serif"],
      },
      keyframes: { fadeUp: { from: { opacity: 0, transform: "translateY(14px)" }, to: { opacity: 1, transform: "none" } } },
      animation: { fadeUp: "fadeUp 1.1s cubic-bezier(.22,.61,.36,1) both" },
    },
  },
  plugins: [],
};
