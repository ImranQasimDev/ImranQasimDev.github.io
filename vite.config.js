import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  /*
   * For a repo named <username>.github.io keep "/".
   * For any other repo name use "/<repo-name>/".
   */
  base: "/",

  plugins: [
    react(),
    tailwindcss(),
  ],

  build: {
    outDir: "dist",
    assetsDir: "assets",
    emptyOutDir: true,
    sourcemap: false,
  },
});