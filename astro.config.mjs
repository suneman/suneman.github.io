import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import remarkHeadingId from "remark-heading-id";
import remarkEmbeds from "./src/lib/remark-embeds.mjs";
import remarkFigureCaptions from "./src/lib/remark-figure-captions.mjs";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeNotesPlacement from "./src/lib/rehype-notes-placement.mjs";

export default defineConfig({
  site: "https://sunelehmann.com",
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkMath, remarkHeadingId, remarkEmbeds, remarkFigureCaptions],
    rehypePlugins: [rehypeKatex, rehypeNotesPlacement],
  },
});
