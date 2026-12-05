import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL ?? "https://portfolio-davi-steiner.davisteiner.workers.dev",
  output: "static",
});
