/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand palette lifted from the original site's CSS
        gold: "#e1a164",
        amber: "#da8848",
        cream: "#fdfec8",
        whatsapp: "#25D366",
        wine: "#280d0f",
        ink: {
          900: "#000000",
          800: "#050505",
          700: "#0b0b0b",
          600: "#1a1a1a",
        },
      },
      fontFamily: {
        // "TheSeasons" / "Antipoda" are commercial fonts on the original.
        // We substitute free look-alikes loaded from Google Fonts.
        display: ['"Playfair Display"', "serif"], // serif display (TheSeasons stand-in)
        sans: ["Poppins", "Inter", "sans-serif"], // body / nav (Antipoda stand-in)
        bebas: ['"Bebas Neue"', "sans-serif"], // condensed bold headings (SIGNATURE CRAFTS, FOOD…)
      },
      letterSpacing: {
        wider2: "0.25em",
        widest2: "0.4em",
      },
    },
  },
  plugins: [],
};
