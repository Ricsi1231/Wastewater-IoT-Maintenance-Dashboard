import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#f6f8fb",
        panel: "#ffffff",
        ink: "#172033",
        muted: "#647084",
        line: "#d9e0ea",
        accent: "#0f766e",
        danger: "#b42318",
        warning: "#b54708",
      },
    },
  },
  plugins: [],
};

export default config;
