import {defineConfig} from 'astro/config';
import vercel from '@astrojs/vercel/serverless';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import {blogPosts} from './src/data/blog.ts';
import {guides} from './src/data/guides.ts';

// Patches node_modules/vite/dist/client/client.mjs
function patchViteErrorOverlay() {
  return {
    name: 'patch-vite-error-overlay',
    transform(code, id) {
      if (id.includes('vite/dist/client/client.mjs')) {
        return code.replace(
          /const editorLink = this\.createLink\(`Open in editor\${[^}]*}\`, void 0\);[\s\S]*?codeHeader\.appendChild\(editorLink\);/g,
          ''
        );
      }
    },
  };
}

/**
 * Astro integration to inject development-only scripts
 */
function injectDevScript(options = {}) {
  const {scriptPath} = options;

  if (!scriptPath) {
    throw new Error('injectDevScript requires a scriptPath');
  }

  return {
    name: 'inject-dev-script',
    hooks: {
      'astro:config:setup': ({injectScript, command, logger}) => {
        if (command === 'dev') {
          logger.info(`Injecting dev script: ${scriptPath}`);

          // Inject as ES module
          injectScript('page', `import "${scriptPath}";`);
        }
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  base: '',
  site: 'https://www.soldbyadnan.com',
  output: 'server',
  trailingSlash: 'never',
  devToolbar: {
    enabled: false,
  },
  server: {
    port: 3000,
    host: true, // Listen on all network interfaces (0.0.0.0)
    strictPort: true,
  },
  adapter: vercel(),
  integrations: [
    react(),
    sitemap({
      // areas/[slug], blog/[slug], and guides/[slug] are rendered on-demand (not prerendered),
      // so the sitemap integration can't discover these routes on its own.
      customPages: [
        ...[
          'cambridge',
          'waterloo',
          'toronto',
          'oakville',
          'london',
          'mississauga',
        ].map((slug) => `https://www.soldbyadnan.com/areas/${slug}`),
        ...blogPosts.map(
          (post) => `https://www.soldbyadnan.com/blog/${post.slug}`
        ),
        ...guides.map(
          (guide) => `https://www.soldbyadnan.com/guides/${guide.slug}`
        ),
      ],
      // Reuse the same updatedDate that already powers each post/guide's
      // JSON-LD dateModified, so the sitemap's lastmod matches reality.
      serialize(item) {
        const lastmodByUrl = new Map([
          ...blogPosts.map((post) => [
            `https://www.soldbyadnan.com/blog/${post.slug}`,
            post.updatedDate,
          ]),
          ...guides.map((guide) => [
            `https://www.soldbyadnan.com/guides/${guide.slug}`,
            guide.updatedDate,
          ]),
        ]);

        const lastmod = lastmodByUrl.get(item.url);
        if (lastmod) {
          item.lastmod = new Date(lastmod).toISOString();
        }

        return item;
      },
    }),
    injectDevScript({scriptPath: '/generated/dev-only.js'}),
  ],
  vite: {
    plugins: [tailwindcss(), patchViteErrorOverlay()],
    server: {
      watch: {
        usePolling: true, // Enable polling for file watching in Docker
        interval: 1000,
        ignored: [
          '**/lost+found/**',
          '**/dist/**',
          '**/node_modules/**',
          '**/src/site-components/**',
        ],
      },
    },
    resolve: {
      // Use react-dom/server.edge instead of react-dom/server.browser for React 19.
      // Without this, MessageChannel from node:worker_threads needs to be polyfilled.
      alias: import.meta.env.PROD
        ? {
            'react-dom/server': 'react-dom/server.edge',
          }
        : undefined,
    },
  },
});
