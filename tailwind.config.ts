import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0d14",
        cloud: "#f7f8fb",
        electric: "#45d5ff",
        mint: "#4af0b8",
        coral: "#ff7a76",
        violet: "#8d7cff"
      },
      boxShadow: {
        glow: "0 0 50px rgba(69, 213, 255, .22)",
        soft: "0 18px 70px rgba(10, 13, 20, .16)"
      },
      backgroundImage: {
        "studio-grid": "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
