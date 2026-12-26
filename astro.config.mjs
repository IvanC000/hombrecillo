import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://hombrecillo.com",
  integrations: [sitemap()],
});
