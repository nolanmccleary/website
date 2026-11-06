import { readFileSync } from 'node:fs';

import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import remarkMath from 'remark-math';

// Hand-written TextMate theme mirroring the melange neovim palette/mapping.
const melange = JSON.parse(
  readFileSync(new URL('./src/themes/melange-dark.json', import.meta.url), 'utf-8'),
);

export default defineConfig({
  site: 'https://nolan.mccleary.ca',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeSlug, rehypeKatex],
    }),
    shikiConfig: {
      theme: melange,
      wrap: true,
    },
  },
});
