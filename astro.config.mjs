import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

// Update 'site' to your real domain before launch.
// If deploying to GitHub Pages WITHOUT a custom domain (i.e. at
// https://<username>.github.io/<repo>/), also set base: '/<repo>'.
export default defineConfig({
  site: 'https://www.sikkarastogicompany.com',
  // base: '/sikka-rastogi-co',
  integrations: [tailwind({ applyBaseStyles: false }), sitemap()],
});
