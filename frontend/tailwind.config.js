/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans:  ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        bg:  { DEFAULT:"#0f1117", 2:"#161b27", 3:"#1c2236", 4:"#222840" },
        em:  { DEFAULT:"#10b981", dark:"#059669", light:"#34d399" },
        amb: { DEFAULT:"#f59e0b", light:"#fbbf24" },
        bdr: { DEFAULT:"rgba(255,255,255,0.08)" },
        t:   { 1:"#f1f5f9", 2:"#94a3b8", 3:"#475569" },
      },
      aspectRatio: { book: "3 / 4" },
    },
  },
  plugins: [],
};
