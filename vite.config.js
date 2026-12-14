import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Base path configured for GitHub Pages project site: https://gnanajeyanthi.github.io/thendral/
export default defineConfig({
  plugins: [react()],
  base: "/thendral/",
});
