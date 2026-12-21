import {defineConfig} from 'astro/config';
import vercel from '@astrojs/vercel/serverless';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import {execSync} from 'node:child_process';
import {readdirSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {guides} from './src/data/guides.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

// Read directly because src/data/blog.ts uses import.meta.glob, which isn't
// available while this config is loading.
const blogDir = new URL('./src/data/blog-posts/', import.meta.url);
const blogPosts = readdirSync(blogDir)
  .filter((file) => file.endsWith('.json'))
  .map((file) => {
    const post = JSON.parse(readFileSync(new URL(file, blogDir), 'utf8'));
    return {
      slug: file.replace(/\.json$/, ''),
      updatedDate: post.updatedDate || post.publishDate,
    };
  });

// Pages with no publishDate/updatedDate field of their own (static marketing
// pages, area pages) fall back to the last git commit date that touched
// their source, so lastmod still reflects a real modification time instead
// of being omitted.
function getLastCommitDate(...relativePaths) {
  let latest;
  for (const relativePath of relativePaths) {
    try {
      const output = execSync(`git log -1 --format=%cI -- "${relativePath}"`, {
        cwd: rootDir,
        stdio: ['ignore', 'pipe', 'ignore'],
      })
        .toString()
        .trim();
      if (!output) continue;
      const date = new Date(output);
      if (!latest || date > latest) {
        latest = date;
      }
    } catch {
      // No git history available (e.g. shallow clone) - leave lastmod unset.
    }
  }
  return latest;
}

const staticPageLastmod = new Map([
  ['https://www.soldbyadnan.com/', getLastCommitDate('src/pages/index.astro')],
  ['https://www.soldbyadnan.com/about', getLastCommitDate('src/pages/about.astro')],
  [
    'https://www.soldbyadnan.com/areas',
    getLastCommitDate('src/pages/areas/index.astro', 'src/data/areas.ts'),
  ],
  ['https://www.soldbyadnan.com/blog', getLastCommitDate('src/pages/blog/index.astro')],
  ['https://www.soldbyadnan.com/buyers', getLastCommitDate('src/pages/buyers.astro')],
  ['https://www.soldbyadnan.com/contact', getLastCommitDate('src/pages/contact.astro')],
  ['https://www.soldbyadnan.com/guides', getLastCommitDate('src/pages/guides/index.astro')],
  [
    'https://www.soldbyadnan.com/privacy-policy',
    getLastCommitDate('src/pages/privacy-policy.astro'),
  ],
  ['https://www.soldbyadnan.com/sellers', getLastCommitDate('src/pages/sellers.astro')],
  [
    'https://www.soldbyadnan.com/terms-of-service',
    getLastCommitDate('src/pages/terms-of-service.astro'),
  ],
]);

const areaPageLastmod = getLastCommitDate(
  'src/pages/areas/[slug].astro',
  'src/data/areas.ts'
);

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
      // Everything else (hub pages, static pages, area pages) falls back to
      // its last git commit date via staticPageLastmod/areaPageLastmod.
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

        let lastmod = lastmodByUrl.get(item.url);

        if (!lastmod && staticPageLastmod.has(item.url)) {
          lastmod = staticPageLastmod.get(item.url);
        }

        if (!lastmod && item.url.startsWith('https://www.soldbyadnan.com/areas/')) {
          lastmod = areaPageLastmod;
        }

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
