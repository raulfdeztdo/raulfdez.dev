import { defineConfig } from 'astro/config';
import robotsTxt from 'astro-robots-txt';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  integrations: [
    sitemap(),
    robotsTxt({
      sitemap: true,
    }),
  ],
  site: 'https://raulfdez.dev',
  // Keep the spaces between inline elements (Astro 7 strips them by default)
  compressHTML: true,
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false
    }
  }
});
