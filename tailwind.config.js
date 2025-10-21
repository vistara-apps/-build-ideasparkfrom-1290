/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(210 40% 98%)",
        accent: "hsl(222.2 47.4% 11.2%)",
        surface: "hsl(210 40% 96.1%)",
        border: "hsl(214.3 31.8% 91.4%)",
        muted: "hsl(210 40% 94%)",
        "muted-foreground": "hsl(215.4 16.3% 46.9%)",
      },
    },
  },
  plugins: [],
}