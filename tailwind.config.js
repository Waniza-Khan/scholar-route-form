/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sora: ["'Sora'", "sans-serif"],
        sans: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        navy:  { 950: "#080C14", 900: "#0B1120", 800: "#0F1829", 700: "#151F35", 600: "#1C2A45", 500: "#243358" },
        cyan:  { 400: "#22D3EE", 500: "#06B6D4", 600: "#0891B2" },
        teal:  { 400: "#2DD4BF", 500: "#14B8A6" },
        amber: { 400: "#FBBF24", 500: "#F59E0B" },
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(6,182,212,0.18) 0%, transparent 70%)",
        "card-glow":  "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(6,182,212,0.08) 0%, transparent 70%)",
      },
    },
  },
  plugins: [],
};
