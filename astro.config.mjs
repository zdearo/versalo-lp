import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  integrations: [react()],
  devToolbar: { enabled: false },
  output: 'static',
  site: 'https://versalo.982293238.xyz',
});
