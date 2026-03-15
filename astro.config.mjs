// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://olivereklund.web.app',  // update to olivereklund.com when domain is ready
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [sitemap()]
});