import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  integrations: [react()],
  devToolbar: { enabled: false },
  output: 'static',
  site: 'https://zdearo.github.io',
  base: '/versalo-lp/',
});
