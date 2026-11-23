import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Catalog is hosted at /ds on the chapter site.
export default defineConfig({
  site: "https://www.isc2chapter-spain.com",
  base: "/ds",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
