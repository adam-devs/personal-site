import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://adamalilou.com',
  integrations: [mdx()],
  // Plain folders + index.html: works on any static host (Cloudflare, GitHub Pages, GoDaddy).
  build: { format: 'directory', inlineStylesheets: 'always' },
  // Pages are tiny, so prefetch on hover makes navigation feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  markdown: { shikiConfig: { theme: 'github-light' } },
});
