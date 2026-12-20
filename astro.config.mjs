import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Agentation feedback toolbar, injected in `astro dev` only (see dev/agentation.mjs).
const agentation = {
  name: 'agentation-dev',
  hooks: {
    'astro:config:setup': ({ command, injectScript, updateConfig }) => {
      if (command !== 'dev') return;
      injectScript('page', `import '/dev/agentation.mjs';`);
      // Pre-bundle up front so Vite doesn't re-optimise mid page load.
      updateConfig({ vite: { optimizeDeps: { include: ['react', 'react-dom/client', 'agentation'] } } });
    },
  },
};

export default defineConfig({
  site: 'https://adamalilou.com',
  integrations: [mdx(), agentation],
  // Plain folders + index.html: works on any static host (Cloudflare, GitHub Pages, GoDaddy).
  build: { format: 'directory', inlineStylesheets: 'always' },
  // Pages are tiny, so prefetch on hover makes navigation feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  markdown: { shikiConfig: { theme: 'github-light' } },
});
