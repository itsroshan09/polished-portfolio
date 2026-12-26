import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  root: "src",
  base: "./",
  plugins: [tailwindcss()],
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("react-dom/")) return "dom";
          if (id.includes("gsap/")) return "gsap";
          if (id.includes("motion")) return "motion";
        },
      },
    },
  },
});
