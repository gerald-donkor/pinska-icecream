import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF9F0",
        chocolate: "#2D1B16",
        strawberry: "#F76C8A",
        pistachio: "#A8C686",
        butter: "#F6C85F",
        caramel: "#E8A15D",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      boxShadow: {
        soft: "0 24px 80px -24px rgba(45, 27, 22, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
