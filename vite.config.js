import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/* Changes on every build so browsers fetch replaced images instead of stale cached copies. */
process.env.VITE_ASSET_VERSION ??= Date.now().toString(36);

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