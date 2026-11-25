// Site settings. "base" is the folder name on GitHub Pages (the sample preview).
import { defineConfig } from "astro/config";
export default defineConfig({
  site: "https://nhernandez601.github.io",
  base: "/Arroyo-Sample",
  trailingSlash: "always",
  build: { format: "directory" },
});
