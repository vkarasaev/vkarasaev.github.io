import responsivePhotos from './src/plugins/responsivePhotos.mjs';
import oneHeading from './src/plugins/oneHeading.mjs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { contentDates } from './src/data/contentDates.mjs';
import remarkArticleToc from './src/plugins/remark-article-toc.mjs';
import rehypeNowrapHyphen from './src/plugins/rehype-nowrap-hyphen.mjs';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Drafts: pages that exist for local preview only. They open on the dev server,
// but are removed from the published build and from the sitemap, even if their
// files get committed. Second line of defence: drafts live in their own
// branches (see AGENTS.md), this filter only catches mistakes.
//   /draft-*/  - any page under development (rename the folder when accepted)
//   /*-prev/   - previous version of a page kept for before/after comparison
const draftDirs = [/^draft-/, /-prev$/];
const isDraftUrl = (url) => draftDirs.some((re) => re.test(new URL(url).pathname.split('/').filter(Boolean)[0] ?? ''));
const dropDraftPages = {
  name: 'drop-draft-pages',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const name of await fs.readdir(root)) {
        if (draftDirs.some((re) => re.test(name))) {
          await fs.rm(path.join(root, name), { recursive: true, force: true });
        }
      }
    },
  },
};

export default defineConfig({
  site: 'https://karasaev.com',
  trailingSlash: 'always',
  // Старые адреса остаются рабочими через meta-refresh редиректы.
  // /soprovozhdenie/ снова доступно по собственному адресу.
  redirects: {
    '/premium/': '/therapy/',
    '/diagnostika/': '/therapy/',
    '/home/': '/',
  },
  integrations: [
    sitemap({
      serialize(item) {
        const date = contentDates[decodeURIComponent(new URL(item.url).pathname)];
        if (date) item.lastmod = date;
        return item;
      },
      filter: (page) => !isDraftUrl(page) && new URL(page).pathname !== '/start/' && !page.includes('/premium/') && !page.includes('/diagnostika/') && !page.includes('/lp/') && !page.includes('/home/') && !page.includes('/sos/') && !page.includes('/oferta/') && !page.includes('-a/') && !page.includes('-b/'),
    }),
    dropDraftPages,
    responsivePhotos,
  ],
  markdown: {
    remarkPlugins: [remarkArticleToc, oneHeading],
    rehypePlugins: [rehypeNowrapHyphen],
  },
});
