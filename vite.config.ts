import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Build de biblioteca. O Storybook reaproveita só os plugins deste arquivo.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist/lib",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      // lib-entry.ts = index.ts + import do theme.css (o CSS não pode ir para o index.d.ts).
      entry: resolve(import.meta.dirname, "src/lib-entry.ts"),
      formats: ["es"],
      fileName: "index",
      cssFileName: "ds-goodcasting",
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "clsx",
        "class-variance-authority",
        "tailwind-merge",
        /^react-icons(\/.*)?$/,
      ],
    },
  },
});
