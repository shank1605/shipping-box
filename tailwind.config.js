/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      container: { center: true, padding: "1rem" },
      colors: { border: "hsl(214.3 31.8% 91.4%)" },
      borderRadius: { xl: "1rem", '2xl': "1.25rem" },
    },
  },
  plugins: [],
};
