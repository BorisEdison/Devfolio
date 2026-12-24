// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://devfolio.borisedison.in",
  output: "static",
  trailingSlash: "ignore",
  integrations: [sitemap()],
});
