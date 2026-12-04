// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import { config } from './src/config.ts';

// https://astro.build/config
export default defineConfig({
  site: config.site,
  base: config.base,
  // Written under dist/dineret/ so the files keep their public paths (see README, «Desplegament»).
  outDir: `./dist${config.base}`,
  i18n: {
    locales: ['ca', 'es', 'en'],
    defaultLocale: 'ca',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'ca',
        locales: { ca: 'ca-ES', es: 'es-ES', en: 'en' },
      },
    }),
  ],
});
