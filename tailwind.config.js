/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#030711",
        panel: "#07101e",
        electric: "#28a7ff",
        gold: "#d6b15f",
        mist: "#8da3bb",
      },
      fontFamily: {
        sans: ["Inter", "SF Pro Display", "SF Pro Text", "Segoe UI", "sans-serif"],
        mono: ["SFMono-Regular", "Cascadia Code", "Roboto Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 60px rgba(40, 167, 255, 0.16)",
        "gold-glow": "0 0 50px rgba(214, 177, 95, 0.12)",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
