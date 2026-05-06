import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.samuelgreenjr.com",
  integrations: [sitemap({ dest: './' })],
  output: "static"
});
