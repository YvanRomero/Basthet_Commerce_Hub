import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://best-deals-hub.pages.dev';

export default defineConfig({
  site: siteUrl,
  outDir: './dist',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
