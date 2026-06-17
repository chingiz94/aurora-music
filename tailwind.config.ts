import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ember: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12"
        },
        ink: "#08080a"
      },
      boxShadow: {
        glow: "0 0 40px rgba(249, 115, 22, 0.24)",
        glass: "0 24px 80px rgba(0, 0, 0, 0.28)"
      },
      backgroundImage: {
        "noise-radial": "radial-gradient(circle at 20% 20%, rgba(249, 115, 22, .22), transparent 32%), radial-gradient(circle at 78% 10%, rgba(255, 255, 255, .12), transparent 28%), radial-gradient(circle at 50% 92%, rgba(234, 88, 12, .18), transparent 35%)"
      }
    }
  },
  plugins: []
};

export default config;
