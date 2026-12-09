// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeTodos from './src/lib/rehype-todos.js';

// `npm run build` removes TODO notes from the output; `npm run dev` shows them.
const isBuild = process.argv.includes('build');

export default defineConfig({
  // The site's address. On GitHub Pages the deploy workflow passes the real one
  // from the repo's Pages settings: a repo named "portfolio" is served at
  // swayam-patel-un.github.io/portfolio/ (BASE_PATH=/portfolio), a repo named
  // "swayam-patel-un.github.io" at the root (BASE_PATH empty). Local builds
  // use the root.
  site: process.env.SITE || 'https://swayam-patel-un.github.io',
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
  markdown: {
    // Math in content/*.md ($...$ and $$...$$) is rendered to HTML at build time.
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, [rehypeTodos, { strip: isBuild }]],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
  devToolbar: { enabled: false },
});
