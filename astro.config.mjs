// @ts-check
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';

// https://astro.build/config
export default defineConfig({
  integrations: [svelte()],
  markdown: {
    shikiConfig: {
      theme: 'rose-pine-moon',
    },
  },
});