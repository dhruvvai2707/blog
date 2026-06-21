import { defineConfig } from 'astro/config';

// If you later buy a domain, set `site` to it, e.g. 'https://dhruvsharma.com'
export default defineConfig({
  site: 'https://example.netlify.app',
  markdown: {
    shikiConfig: { theme: 'github-light', wrap: true },
  },
});
