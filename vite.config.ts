import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // IMPORTANT pour GitHub Pages (repo pages) : chemins relatifs
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        portfolioEn: "portfolio-en/index.html",
        musiques: "musiques/index.html",
        musiquesEn: "musiques-en/index.html",
        technicalSheet: "technique/index.html",
        technicalSheetEn: "technique-en/index.html",
        contratPrestation: "contrat-prestation/index.html",
      },
    },
  },
});
